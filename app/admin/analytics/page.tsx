"use client"

import { AdminRouteGuard } from "@/components/admin-route-guard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Users, AlertTriangle, CheckCircle, BarChart3, PieChart, Target } from "lucide-react"
import { getQuizResponses, getAllQuizzes } from "@/lib/data"
import Link from "next/link"

function AdminAnalyticsContent() {
  const responses = getQuizResponses()
  const quizzes = getAllQuizzes()

  // Calculate comprehensive analytics
  const totalResponses = responses.length
  const averageRiskScore =
    responses.length > 0 ? Math.round(responses.reduce((sum, r) => sum + r.riskScore, 0) / responses.length) : 0

  const riskDistribution = responses.reduce(
    (acc, response) => {
      acc[response.riskLevel]++
      return acc
    },
    { low: 0, medium: 0, high: 0 },
  )

  // Quiz-specific analytics
  const quizAnalytics = quizzes.map((quiz) => {
    const quizResponses = responses.filter((r) => r.quizId === quiz.id)
    const avgScore =
      quizResponses.length > 0
        ? Math.round(quizResponses.reduce((sum, r) => sum + r.riskScore, 0) / quizResponses.length)
        : 0

    const riskBreakdown = quizResponses.reduce(
      (acc, r) => {
        acc[r.riskLevel]++
        return acc
      },
      { low: 0, medium: 0, high: 0 },
    )

    return {
      quiz,
      responses: quizResponses.length,
      averageScore: avgScore,
      riskBreakdown,
    }
  })

  // Time-based analytics (last 30 days)
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const recentResponses = responses.filter((r) => new Date(r.completedAt) >= thirtyDaysAgo)
  const recentGrowth = recentResponses.length

  // Question analysis - find most problematic areas
  const questionAnalysis = responses.reduce(
    (acc, response) => {
      response.answers.forEach((answer) => {
        const quiz = quizzes.find((q) => q.id === response.quizId)
        const question = quiz?.questions.find((q) => q.id === answer.questionId)
        const selectedOption = question?.options?.find((o) => answer.selectedOptions.includes(o.id))

        if (question && selectedOption) {
          if (!acc[question.id]) {
            acc[question.id] = {
              question: question.text,
              totalAnswers: 0,
              highRiskAnswers: 0,
              mediumRiskAnswers: 0,
              lowRiskAnswers: 0,
            }
          }

          acc[question.id].totalAnswers++
          if (selectedOption.riskLevel === "high") acc[question.id].highRiskAnswers++
          else if (selectedOption.riskLevel === "medium") acc[question.id].mediumRiskAnswers++
          else acc[question.id].lowRiskAnswers++
        }
      })
      return acc
    },
    {} as Record<string, any>,
  )

  const problematicQuestions = Object.values(questionAnalysis)
    .map((q: any) => ({
      ...q,
      highRiskPercentage: q.totalAnswers > 0 ? Math.round((q.highRiskAnswers / q.totalAnswers) * 100) : 0,
    }))
    .sort((a: any, b: any) => b.highRiskPercentage - a.highRiskPercentage)
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="text-slate-600 hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-serif font-bold text-xl text-slate-800">Analytics Dashboard</h1>
              <p className="text-sm text-slate-600">Comprehensive insights and trends</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assessments</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalResponses}</div>
              <p className="text-xs text-muted-foreground">+{recentGrowth} in last 30 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Risk Score</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageRiskScore}%</div>
              <p className="text-xs text-muted-foreground">Lower scores are better</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Risk Users</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{riskDistribution.high}</div>
              <p className="text-xs text-muted-foreground">
                {totalResponses > 0 ? Math.round((riskDistribution.high / totalResponses) * 100) : 0}% of total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Safety Champions</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{riskDistribution.low}</div>
              <p className="text-xs text-muted-foreground">
                {totalResponses > 0 ? Math.round((riskDistribution.low / totalResponses) * 100) : 0}% of total
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Risk Distribution Visualization */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-blue-600" />
              <CardTitle className="font-serif">Risk Level Distribution</CardTitle>
            </div>
            <CardDescription>Visual breakdown of user risk levels across all assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm font-medium">Low Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600">{riskDistribution.low} users</span>
                  <Badge variant="outline" className="text-emerald-700 border-emerald-200">
                    {totalResponses > 0 ? Math.round((riskDistribution.low / totalResponses) * 100) : 0}%
                  </Badge>
                </div>
              </div>
              <Progress
                value={totalResponses > 0 ? (riskDistribution.low / totalResponses) * 100 : 0}
                className="h-2"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-sm font-medium">Medium Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600">{riskDistribution.medium} users</span>
                  <Badge variant="outline" className="text-amber-700 border-amber-200">
                    {totalResponses > 0 ? Math.round((riskDistribution.medium / totalResponses) * 100) : 0}%
                  </Badge>
                </div>
              </div>
              <Progress
                value={totalResponses > 0 ? (riskDistribution.medium / totalResponses) * 100 : 0}
                className="h-2"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm font-medium">High Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600">{riskDistribution.high} users</span>
                  <Badge variant="outline" className="text-red-700 border-red-200">
                    {totalResponses > 0 ? Math.round((riskDistribution.high / totalResponses) * 100) : 0}%
                  </Badge>
                </div>
              </div>
              <Progress
                value={totalResponses > 0 ? (riskDistribution.high / totalResponses) * 100 : 0}
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quiz Performance */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <CardTitle className="font-serif">Quiz Performance</CardTitle>
              </div>
              <CardDescription>Comparison of different assessment types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {quizAnalytics.map((analytics) => (
                  <div key={analytics.quiz.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-slate-800">{analytics.quiz.title}</h4>
                      <Badge variant="outline">{analytics.responses} responses</Badge>
                    </div>
                    <div className="text-sm text-slate-600 mb-2">Average Risk Score: {analytics.averageScore}%</div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center p-2 bg-emerald-50 rounded">
                        <div className="font-semibold text-emerald-700">{analytics.riskBreakdown.low}</div>
                        <div className="text-emerald-600">Low</div>
                      </div>
                      <div className="text-center p-2 bg-amber-50 rounded">
                        <div className="font-semibold text-amber-700">{analytics.riskBreakdown.medium}</div>
                        <div className="text-amber-600">Medium</div>
                      </div>
                      <div className="text-center p-2 bg-red-50 rounded">
                        <div className="font-semibold text-red-700">{analytics.riskBreakdown.high}</div>
                        <div className="text-red-600">High</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Problem Areas */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <CardTitle className="font-serif">Areas of Concern</CardTitle>
              </div>
              <CardDescription>Questions with highest risk responses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {problematicQuestions.map((question: any, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium text-slate-800 leading-relaxed">{question.question}</p>
                      <Badge
                        variant="outline"
                        className={
                          question.highRiskPercentage >= 50
                            ? "text-red-700 border-red-200 bg-red-50"
                            : question.highRiskPercentage >= 25
                              ? "text-amber-700 border-amber-200 bg-amber-50"
                              : "text-slate-700 border-slate-200 bg-slate-50"
                        }
                      >
                        {question.highRiskPercentage}% high risk
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-500">
                      {question.totalAnswers} total responses • {question.highRiskAnswers} high risk answers
                    </div>
                    <Progress value={question.highRiskPercentage} className="h-1" />
                  </div>
                ))}
                {problematicQuestions.length === 0 && (
                  <div className="text-center py-8 text-slate-500">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p>No significant problem areas identified</p>
                    <p className="text-xs">Users are generally following good practices</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function AdminAnalyticsPage() {
  return (
    <AdminRouteGuard>
      <AdminAnalyticsContent />
    </AdminRouteGuard>
  )
}
