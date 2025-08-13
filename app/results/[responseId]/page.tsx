"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Shield,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  Share2,
  Download,
  RefreshCw,
  TrendingUp,
  Award,
  AlertCircle,
} from "lucide-react"
import { getQuizResponses, getQuiz, getRecommendations } from "@/lib/data"
import type { QuizResponse } from "@/lib/types"
import Link from "next/link"
import { formatDate } from "@/lib/utils"

export default function ResultsPage() {
  const params = useParams()
  const responseId = params.responseId as string

  const [response, setResponse] = useState<QuizResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const responses = getQuizResponses()
    const foundResponse = responses.find((r) => r.id === responseId)
    setResponse(foundResponse || null)
    setLoading(false)
  }, [responseId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your results...</p>
        </div>
      </div>
    )
  }

  if (!response) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <Card className="max-w-md mx-4">
          <CardHeader className="text-center">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <CardTitle>Results Not Found</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-slate-600 mb-6">
              We couldn't find the results you're looking for. The assessment may have expired or the link may be
              incorrect.
            </p>
            <Button asChild>
              <Link href="/">Take New Assessment</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const quiz = getQuiz(response.quizId)
  const recommendations = getRecommendations(response.riskLevel, response.answers)

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-emerald-600 bg-emerald-50 border-emerald-200"
      case "medium":
        return "text-amber-600 bg-amber-50 border-amber-200"
      case "high":
        return "text-red-600 bg-red-50 border-red-200"
      default:
        return "text-slate-600 bg-slate-50 border-slate-200"
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "low":
        return <CheckCircle className="w-6 h-6" />
      case "medium":
        return <AlertTriangle className="w-6 h-6" />
      case "high":
        return <AlertCircle className="w-6 h-6" />
      default:
        return <Shield className="w-6 h-6" />
    }
  }

  const getRiskMessage = (level: string, score: number) => {
    switch (level) {
      case "low":
        return {
          title: "Excellent Safety Practices!",
          description: "You're doing a great job maintaining safe beauty practices. Keep up the excellent work!",
        }
      case "medium":
        return {
          title: "Good Foundation, Room for Improvement",
          description:
            "You have solid beauty safety habits, but there are some areas where you can enhance your routine.",
        }
      case "high":
        return {
          title: "Important Safety Improvements Needed",
          description:
            "Your current practices may put you at risk. Let's work together to make your beauty routine safer.",
        }
      default:
        return {
          title: "Assessment Complete",
          description: "Here are your personalized results and recommendations.",
        }
    }
  }

  const riskMessage = getRiskMessage(response.riskLevel, response.riskScore)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Results Header */}
        <div className="text-center mb-8">
          <Badge className="mb-4 bg-blue-100 text-blue-700">Assessment Complete</Badge>
          <h1 className="font-serif font-bold text-4xl text-slate-800 mb-4">Your Beauty Safety Results</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Based on your responses, we've analyzed your beauty care practices and prepared personalized
            recommendations.
          </p>
        </div>

        {/* Risk Level Card */}
        <Card className={`mb-8 border-2 ${getRiskColor(response.riskLevel)}`}>
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center ${getRiskColor(response.riskLevel)}`}
              >
                {getRiskIcon(response.riskLevel)}
              </div>
            </div>
            <CardTitle className="font-serif text-2xl mb-2">{riskMessage.title}</CardTitle>
            <p className="text-slate-600 max-w-md mx-auto">{riskMessage.description}</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-800 mb-1">{response.riskScore}%</div>
                <div className="text-sm text-slate-600">Risk Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-800 mb-1 capitalize">{response.riskLevel}</div>
                <div className="text-sm text-slate-600">Risk Level</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-800 mb-1">{response.answers.length}</div>
                <div className="text-sm text-slate-600">Questions Answered</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-600">Overall Safety Score</span>
                <span className="text-sm text-slate-500">{response.riskScore}%</span>
              </div>
              <Progress value={100 - response.riskScore} className="h-3" />
              <p className="text-xs text-slate-500 mt-1">Higher scores indicate better safety practices</p>
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-amber-500" />
              <CardTitle className="font-serif text-xl">Personalized Recommendations</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-semibold text-blue-600">{index + 1}</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{recommendation}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Analysis */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              <CardTitle className="font-serif text-xl">Detailed Analysis</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {response.answers.map((answer, index) => {
                const question = quiz.questions.find((q) => q.id === answer.questionId)
                const selectedOption = question?.options?.find((o) => answer.selectedOptions.includes(o.id))

                if (!question || !selectedOption) return null

                return (
                  <div key={answer.id} className="border-l-4 border-slate-200 pl-4">
                    <h4 className="font-medium text-slate-800 mb-2">{question.text}</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className={`${getRiskColor(selectedOption.riskLevel)} border`}>
                        {selectedOption.riskLevel} risk
                      </Badge>
                      <span className="text-sm text-slate-600">Your answer: {selectedOption.text}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Assessment Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-serif text-xl">Assessment Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-slate-600">Quiz:</span>
                <p className="text-slate-800">{quiz.title}</p>
              </div>
              <div>
                <span className="font-medium text-slate-600">Completed:</span>
                <p className="text-slate-800">{formatDate(response.completedAt)}</p>
              </div>
              <div>
                <span className="font-medium text-slate-600">Session ID:</span>
                <p className="text-slate-800 font-mono text-xs">{response.sessionId}</p>
              </div>
              <div>
                <span className="font-medium text-slate-600">Questions:</span>
                <p className="text-slate-800">{response.answers.length} answered</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild className="bg-blue-600 hover:bg-sky-500">
            <Link href="/">
              <RefreshCw className="w-5 h-5 mr-2" />
              Take Another Assessment
            </Link>
          </Button>
          <Button variant="outline" size="lg">
            <Award className="w-5 h-5 mr-2" />
            View Safety Tips
          </Button>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Disclaimer:</strong> This assessment is for educational purposes only and should not replace
            professional medical or dermatological advice. If you have specific skin concerns or allergies, please
            consult with a healthcare professional.
          </p>
        </div>
      </div>
    </div>
  )
}
