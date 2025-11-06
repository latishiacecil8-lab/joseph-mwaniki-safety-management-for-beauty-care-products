import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import jwt from "jsonwebtoken"
import type { RiskLevel } from "@prisma/client"

export async function POST(request: Request) {
  try {
    const { quizId, responses } = await request.json()

    // Get user from token
    const authHeader = request.headers.get("authorization")
    let userId: string | null = null
    let userEmail: string | null = null
    let userName: string | null = null

    if (authHeader?.startsWith("Bearer ")) {
      try {
        const token = authHeader.substring(7)
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback-secret") as { 
          userId: string
          email?: string
          name?: string
        }
        userId = decoded.userId
        userEmail = decoded.email || null
        userName = decoded.name || null
      } catch (error) {
        // Continue without user ID for anonymous submissions
      }
    }

    // Calculate scores and risk level
    const totalScore = responses.reduce((sum: number, r: any) => sum + (r.riskValue || 0), 0)
    const maxScore = responses.length * 3 // Assuming max riskValue is 3
    const averageRisk = responses.length > 0 ? totalScore / responses.length : 0
    const riskLevel: RiskLevel = 
      averageRisk >= 3 ? 'CRITICAL' : 
      averageRisk >= 2 ? 'HIGH' : 
      averageRisk >= 1 ? 'MODERATE' : 'LOW'

    // Create quiz response
    const quizResponse = await prisma.quizResponse.create({
      data: {
        quizId,
        userId,
        userEmail,
        userName,
        totalScore,
        maxScore,
        riskLevel,
        answers: {
          create: responses.map((response: any) => ({
            questionId: response.questionId,
            answerId: response.answerId,
          })),
        },
      },
      include: {
        answers: {
          include: {
            question: true,
            answer: true,
          },
        },
      },
    })

    return NextResponse.json({
      message: "Quiz submitted successfully",
      responseId: quizResponse.id,
      riskLevel: quizResponse.riskLevel,
      totalScore: quizResponse.totalScore,
    })
  } catch (error) {
    console.error("Quiz submission error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}