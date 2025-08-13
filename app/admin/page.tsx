"use client"

import { AdminRouteGuard } from "@/components/admin-route-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  FileText,
  LogOut,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Eye,
  Settings,
} from "lucide-react"
import { useAdminAuth } from "@/hooks/use-admin-auth"
import { getQuizResponses, getAllQuizzes } from "@/lib/data"
import { formatDate } from "@/lib/utils"
import { useRouter } from "next/navigation"
import Link from "next/link"

function AdminDashboardContent() {
  const { session, logout } = useAdminAuth()
  const router = useRouter()
  const responses = getQuizResponses()
  const quizzes = getAllQuizzes()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  // Calculate stats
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

  const recentResponses = responses
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-serif font-bold text-xl text-slate-800">Admin Dashboard</h1>
                <p className="text-sm text-slate-600">Welcome back, {session?.user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href="/">
                  <Eye className="w-4 h-4 mr-2" />
                  View Site
                </Link>
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" asChild>
            <Link href="/admin/responses">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">View All Responses</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalResponses}</div>
                <p className="text-xs text-muted-foreground">Total assessment responses</p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" asChild>
            <Link href="/admin/analytics">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Analytics Dashboard</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{averageRiskScore}%</div>
                <p className="text-xs text-muted-foreground">Average risk score</p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quiz Management</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{quizzes.length}</div>
              <p className="text-xs text-muted-foreground">Active quiz types</p>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Responses</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalResponses}</div>
              <p className="text-xs text-muted-foreground">Across {quizzes.length} quiz types</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Risk Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageRiskScore}%</div>
              <p className="text-xs text-muted-foreground">Lower is better</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Risk Users</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{riskDistribution.high}</div>
              <p className="text-xs text-muted-foreground">Need immediate attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Risk Users</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{riskDistribution.low}</div>
              <p className="text-xs text-muted-foreground">Following best practices</p>
            </CardContent>
          </Card>
        </div>

        {/* Risk Distribution */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-serif">Risk Level Distribution</CardTitle>
            <CardDescription>Overview of user risk levels across all assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <div className="text-3xl font-bold text-emerald-600 mb-2">{riskDistribution.low}</div>
                <div className="text-sm text-emerald-700">Low Risk</div>
                <div className="text-xs text-emerald-600 mt-1">
                  {totalResponses > 0 ? Math.round((riskDistribution.low / totalResponses) * 100) : 0}%
                </div>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="text-3xl font-bold text-amber-600 mb-2">{riskDistribution.medium}</div>
                <div className="text-sm text-amber-700">Medium Risk</div>
                <div className="text-xs text-amber-600 mt-1">
                  {totalResponses > 0 ? Math.round((riskDistribution.medium / totalResponses) * 100) : 0}%
                </div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="text-3xl font-bold text-red-600 mb-2">{riskDistribution.high}</div>
                <div className="text-sm text-red-700">High Risk</div>
                <div className="text-xs text-red-600 mt-1">
                  {totalResponses > 0 ? Math.round((riskDistribution.high / totalResponses) * 100) : 0}%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Responses */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-serif">Recent Assessment Results</CardTitle>
                <CardDescription>Latest quiz completions and their risk levels</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/admin/responses">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {recentResponses.length > 0 ? (
              <div className="space-y-4">
                {recentResponses.map((response) => {
                  const quiz = quizzes.find((q) => q.id === response.quizId)
                  return (
                    <div
                      key={response.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <div>
                          <p className="font-medium text-slate-800">{quiz?.title || "Unknown Quiz"}</p>
                          <p className="text-sm text-slate-600">{formatDate(response.completedAt)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-sm font-medium">{response.riskScore}% Risk Score</p>
                          <p className="text-xs text-slate-500">{response.answers.length} questions</p>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            response.riskLevel === "low"
                              ? "border-emerald-200 text-emerald-700 bg-emerald-50"
                              : response.riskLevel === "medium"
                                ? "border-amber-200 text-amber-700 bg-amber-50"
                                : "border-red-200 text-red-700 bg-red-50"
                          }
                        >
                          {response.riskLevel} risk
                        </Badge>
                        <Button size="sm" variant="ghost" asChild>
                          <Link href={`/results/${response.id}`}>
                            <Eye className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <FileText className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                <p>No assessment results yet</p>
                <p className="text-sm">Results will appear here as users complete quizzes</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function AdminPage() {
  return (
    <AdminRouteGuard>
      <AdminDashboardContent />
    </AdminRouteGuard>
  )
}
