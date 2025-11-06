import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"

export async function GET(
  request: Request,
  { params }: { params: { responseId: string } }
) {
  try {
    const quizResponse = await prisma.quizResponse.findUnique({
      where: { id: params.responseId },
      include: {
        quiz: true,
        answers: {
          include: {
            question: {
              include: {
                answers: true, // This matches your schema's Question -> Answer relation
              },
            },
            answer: true, // This matches ResponseAnswer -> Answer relation
          },
        },
      },
    })

    if (!quizResponse) {
      return NextResponse.json(
        { error: "Quiz response not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(quizResponse)
  } catch (error) {
    console.error("Get results error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}