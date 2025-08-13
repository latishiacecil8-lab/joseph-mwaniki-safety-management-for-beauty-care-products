"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, ArrowRight, CheckCircle, AlertCircle } from "lucide-react"
import { getQuiz, generateSessionId, saveQuizResponse, calculateRiskScore } from "@/lib/data"
import { LoadingSpinner } from "@/components/loading-spinner"
import type { Quiz, Answer } from "@/lib/types"
import { generateId } from "@/lib/utils"
import Link from "next/link"

export default function QuizPage() {
  const params = useParams()
  const router = useRouter()
  const quizId = params.quizId as string

  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [selectedOption, setSelectedOption] = useState<string>("")
  const [sessionId] = useState(() => generateSessionId())
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)

  const currentAnswer = answers.find((a) => a.questionId === quiz?.questions[currentQuestionIndex]?.id)
  const isLastQuestion = quiz?.questions.length ? currentQuestionIndex === quiz.questions.length - 1 : false
  const currentQuestion = quiz?.questions[currentQuestionIndex]
  const progress = quiz?.questions.length ? ((currentQuestionIndex + 1) / quiz.questions.length) * 100 : 0

  useEffect(() => {
    try {
      const loadedQuiz = getQuiz(quizId)
      if (!loadedQuiz) {
        setError("Quiz not found. Please check the URL and try again.")
        return
      }
      setQuiz(loadedQuiz)
    } catch (err) {
      setError("Failed to load quiz. Please try again.")
      console.error("Quiz loading error:", err)
    } finally {
      setIsLoading(false)
    }
  }, [quizId])

  useEffect(() => {
    // Set selected option when navigating between questions
    if (currentAnswer) {
      setSelectedOption(currentAnswer.selectedOptions[0] || "")
    } else {
      setSelectedOption("")
    }
  }, [currentQuestionIndex, currentAnswer])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-slate-600">Loading assessment...</p>
        </div>
      </div>
    )
  }

  if (error || !quiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <CardTitle>Unable to Load Quiz</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-slate-600">{error || "The requested quiz could not be found."}</p>
            <div className="flex gap-2">
              <Button asChild className="flex-1">
                <Link href="/">Return Home</Link>
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()} className="flex-1">
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId)
    setError("")

    // Update or create answer
    const newAnswer: Answer = {
      id: currentAnswer?.id || generateId(),
      questionId: currentQuestion.id,
      responseId: sessionId,
      selectedOptions: [optionId],
    }

    setAnswers((prev) => {
      const filtered = prev.filter((a) => a.questionId !== currentQuestion.id)
      return [...filtered, newAnswer]
    })
  }

  const handleNext = () => {
    if (!selectedOption) {
      setError("Please select an answer before continuing.")
      return
    }

    if (isLastQuestion) {
      handleSubmit()
    } else {
      setCurrentQuestionIndex((prev) => prev + 1)
      setError("")
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
      setError("")
    }
  }

  const handleSubmit = async () => {
    if (answers.length !== quiz.questions.length) {
      setError("Please answer all questions before submitting.")
      return
    }

    setIsSubmitting(true)
    setError("")

    try {
      const { score, level } = calculateRiskScore(answers, quiz)

      const response = {
        id: generateId(),
        quizId: quiz.id,
        sessionId,
        answers,
        completedAt: new Date(),
        riskScore: score,
        riskLevel: level,
      }

      saveQuizResponse(response)

      // Navigate to results page
      router.push(`/results/${response.id}`)
    } catch (error) {
      console.error("Error submitting quiz:", error)
      setError("Failed to submit your responses. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors"
              aria-label="Return to homepage"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
            <div className="text-sm text-slate-600" aria-live="polite">
              Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-slate-600">Progress</span>
            <span className="text-sm text-slate-500">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" aria-label={`Quiz progress: ${Math.round(progress)}%`} />
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Question Card */}
        <Card className="mb-8 border-slate-200 shadow-lg">
          <CardHeader className="pb-6">
            <CardTitle className="font-serif text-2xl text-slate-800 leading-relaxed">
              {currentQuestion.text}
              {currentQuestion.required && (
                <span className="text-red-500 ml-1" aria-label="required">
                  *
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={selectedOption}
              onValueChange={handleOptionSelect}
              className="space-y-4"
              aria-label="Answer options"
            >
              {currentQuestion.options?.map((option) => (
                <div
                  key={option.id}
                  className={`flex items-start space-x-3 p-4 rounded-lg border transition-all duration-200 cursor-pointer hover:bg-slate-50 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 ${
                    selectedOption === option.id ? "border-blue-500 bg-blue-50" : "border-slate-200"
                  }`}
                  onClick={() => handleOptionSelect(option.id)}
                >
                  <RadioGroupItem value={option.id} id={option.id} className="mt-1" />
                  <Label htmlFor={option.id} className="flex-1 text-slate-700 cursor-pointer leading-relaxed">
                    {option.text}
                  </Label>
                  {selectedOption === option.id && (
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" aria-hidden="true" />
                  )}
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-6 bg-transparent"
            aria-label="Go to previous question"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <Button
            onClick={handleNext}
            disabled={!selectedOption || isSubmitting}
            className="bg-blue-600 hover:bg-sky-500 px-6"
            aria-label={isLastQuestion ? "Complete assessment" : "Go to next question"}
          >
            {isSubmitting ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Submitting...
              </>
            ) : isLastQuestion ? (
              <>
                Complete Assessment
                <CheckCircle className="w-4 h-4 ml-2" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        {/* Quiz Info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            {quiz.title} • {quiz.questions.length} Questions
          </p>
        </div>
      </div>
    </div>
  )
}
