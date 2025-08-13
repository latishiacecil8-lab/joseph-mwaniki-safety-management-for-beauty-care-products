"use client"

import { useState } from "react"
import { AdminRouteGuard } from "@/components/admin-route-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Search, Download, Eye, Calendar, Users, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"
import { getQuizResponses, getAllQuizzes } from "@/lib/data"
import { formatDate } from "@/lib/utils"
import Link from "next/link"

function AdminResponsesContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [riskFilter, setRiskFilter] = useState<string>("all")
  const [quizFilter, setQuizFilter] = useState<string>("all")

  const responses = getQuizResponses()
  const quizzes = getAllQuizzes()

  // Filter responses
  const filteredResponses = responses.filter((response) => {
    const matchesSearch = response.sessionId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRisk = riskFilter === "all" || response.riskLevel === riskFilter
    const matchesQuiz = quizFilter === "all" || response.quizId === quizFilter
    return matchesSearch && matchesRisk && matchesQuiz
  })

  const sortedResponses = filteredResponses.sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
  )

  const exportData = () => {
    const csvContent = [
      ["Session ID", "Quiz", "Risk Level", "Risk Score", "Completed At", "Questions Answered"].join(","),
      ...sortedResponses.map((response) => {
        const quiz = quizzes.find((q) => q.id === response.quizId)
        return [
          response.sessionId,
          quiz?.title || "Unknown",
          response.riskLevel,
          response.riskScore,
          formatDate(response.completedAt),
          response.answers.length,
        ].join(",")
      }),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `beauty-quiz-responses-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const getRiskBadge = (level: string) => {
    const colors = {
      low: "border-emerald-200 text-emerald-700 bg-emerald-50",
      medium: "border-amber-200 text-amber-700 bg-amber-50",
      high: "border-red-200 text-red-700 bg-red-50",
    }
    return colors[level as keyof typeof colors] || "border-slate-200 text-slate-700 bg-slate-50"
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "low":
        return <CheckCircle className="w-4 h-4" />
      case "medium":
        return <TrendingUp className="w-4 h-4" />
      case "high":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/admin" className="text-slate-600 hover:text-blue-600 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="font-serif font-bold text-xl text-slate-800">Assessment Responses</h1>
                <p className="text-sm text-slate-600">{filteredResponses.length} responses found</p>
              </div>
            </div>
            <Button onClick={exportData} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="font-serif text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search Session</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Search by session ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Risk Level</label>
                <Select value={riskFilter} onValueChange={setRiskFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All risk levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Risk Levels</SelectItem>
                    <SelectItem value="low">Low Risk</SelectItem>
                    <SelectItem value="medium">Medium Risk</SelectItem>
                    <SelectItem value="high">High Risk</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Quiz Type</label>
                <Select value={quizFilter} onValueChange={setQuizFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All quizzes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Quizzes</SelectItem>
                    {quizzes.map((quiz) => (
                      <SelectItem key={quiz.id} value={quiz.id}>
                        {quiz.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Responses Table */}
        <Card>
          <CardHeader>
            <CardTitle className="font-serif">Response Details</CardTitle>
            <CardDescription>Detailed view of all assessment responses</CardDescription>
          </CardHeader>
          <CardContent>
            {sortedResponses.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Session</TableHead>
                      <TableHead>Quiz</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Completed</TableHead>
                      <TableHead>Questions</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedResponses.map((response) => {
                      const quiz = quizzes.find((q) => q.id === response.quizId)
                      return (
                        <TableRow key={response.id}>
                          <TableCell className="font-mono text-xs">
                            {response.sessionId.split("-").slice(-1)[0]}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{quiz?.title || "Unknown Quiz"}</p>
                              <p className="text-xs text-slate-500">{quiz?.description}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className={getRiskBadge(response.riskLevel)}>
                              <span className="flex items-center gap-1">
                                {getRiskIcon(response.riskLevel)}
                                {response.riskLevel}
                              </span>
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="text-center">
                              <div className="font-semibold">{response.riskScore}%</div>
                              <div className="text-xs text-slate-500">risk score</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-slate-400" />
                              <span className="text-sm">{formatDate(response.completedAt)}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">{response.answers.length}</TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline" asChild>
                              <Link href={`/results/${response.id}`}>
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="font-medium text-slate-600 mb-2">No responses found</h3>
                <p className="text-slate-500 text-sm">
                  {responses.length === 0
                    ? "No assessment responses yet"
                    : "Try adjusting your filters to see more results"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function AdminResponsesPage() {
  return (
    <AdminRouteGuard>
      <AdminResponsesContent />
    </AdminRouteGuard>
  )
}
