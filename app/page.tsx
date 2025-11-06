"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Sparkles, Shield, Users, ArrowRight, CheckCircle, Clock, Star, AlertCircle } from "lucide-react"
import { getAllQuizzes } from "@/lib/data"
import { LoadingSpinner } from "@/components/loading-spinner"
import Link from "next/link"

export default function HomePage() {
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null)
  const [quizzes, setQuizzes] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string>("")

  useEffect(() => {
    try {
      const availableQuizzes = getAllQuizzes()
      setQuizzes(availableQuizzes)
    } catch (err) {
      setError("Failed to load available quizzes. Please refresh the page.")
      console.error("Quiz loading error:", err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-slate-600">Loading BeautySafe...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif font-bold text-xl text-slate-800">BeautySafe</span>
            </div>
            <nav className="hidden md:flex items-center gap-6" role="navigation" aria-label="Main navigation">
              <Link href="#features" className="text-slate-600 hover:text-blue-600 transition-colors">
                About
              </Link>
              <Link href="#quiz-selection" className="text-slate-600 hover:text-blue-600 transition-colors">
                Take Quiz
              </Link>
              <Link href="/login" className="text-slate-600 hover:text-blue-600 transition-colors">
                Sign In
              </Link>
              <Link href="/admin" className="text-slate-600 hover:text-blue-600 transition-colors">
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-blue-100 text-blue-700 hover:bg-blue-200">
              Trusted by 10,000+ Beauty Enthusiasts
            </Badge>

            <h1 className="font-serif font-bold text-5xl md:text-6xl text-slate-800 mb-6 leading-tight">
              Empower Your Beauty Routine
            </h1>

            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Take control of your beauty practices with personalized safety insights. Our expert-designed assessments
              help you make informed decisions about your skincare and cosmetics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-sky-500 text-white px-8 py-3 text-lg transition-all duration-200 transform hover:scale-105"
                asChild
                aria-label="Start your beauty safety assessment"
              >
                <Link href="/register">
                  Start Your Assessment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-3 text-lg bg-transparent"
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                <div className="text-slate-600">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">5 Min</div>
                <div className="text-slate-600">Quick Assessment</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-slate-600">Available Anytime</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="font-serif font-bold text-3xl text-slate-800 mb-4">Why Choose BeautySafe?</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Our comprehensive approach ensures you get the most accurate and actionable beauty safety guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-slate-200 hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="text-center pb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="font-serif text-xl">Expert-Backed</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-slate-600">
                    Our assessments are developed by dermatologists and beauty safety experts to ensure accuracy.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200 hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="text-center pb-4">
                  <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-sky-600" />
                  </div>
                  <CardTitle className="font-serif text-xl">Personalized</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-slate-600">
                    Get tailored recommendations based on your unique skin type, lifestyle, and beauty habits.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200 hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="text-center pb-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <CardTitle className="font-serif text-xl">Actionable</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-slate-600">
                    Receive clear, practical steps you can implement immediately to improve your beauty safety.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Quiz Selection */}
        <section id="quiz-selection" className="py-16 px-4 bg-slate-50">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="font-serif font-bold text-3xl text-slate-800 mb-4">Choose Your Assessment</h2>
              <p className="text-slate-600">Select the assessment that best fits your needs and available time.</p>
              <p className="text-sm text-blue-600 mt-2">
                <Link href="/register" className="hover:underline">
                  Create an account
                </Link>{" "}
                or{" "}
                <Link href="/login" className="hover:underline">
                  sign in
                </Link>{" "}
                to save your results and track your progress.
              </p>
            </div>

            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quizzes.map((quiz) => (
                <Card
                  key={quiz.id}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 ${
                    selectedQuiz === quiz.id ? "ring-2 ring-blue-500 bg-blue-50" : "hover:bg-white"
                  }`}
                  onClick={() => setSelectedQuiz(quiz.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selectedQuiz === quiz.id}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setSelectedQuiz(quiz.id)
                    }
                  }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="font-serif text-xl mb-2">{quiz.title}</CardTitle>
                        <CardDescription className="text-slate-600">{quiz.description}</CardDescription>
                      </div>
                      {selectedQuiz === quiz.id && (
                        <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" aria-hidden="true" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {quiz.questions.length <= 5 ? "5 min" : "10 min"}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        {quiz.questions.length} questions
                      </div>
                    </div>

                    {quiz.id === "quick-beauty-safety-quiz" && (
                      <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                        Quick Start
                      </Badge>
                    )}

                    {quiz.id === "comprehensive-beauty-safety-quiz" && (
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        Most Popular
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button
                size="lg"
                disabled={!selectedQuiz}
                className="bg-blue-600 hover:bg-sky-500 text-white px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                asChild={!!selectedQuiz}
                aria-label={selectedQuiz ? "Sign in to begin assessment" : "Select an assessment first"}
              >
                {selectedQuiz ? (
                  <Link href={`/login?redirect=/quiz/${selectedQuiz}`}>
                    Sign In to Begin
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                ) : (
                  <>Select an Assessment</>
                )}
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-serif font-bold text-xl">BeautySafe</span>
              </div>
              <p className="text-slate-400">
                Empowering safer beauty practices through expert guidance and personalized assessments.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Safety Guidelines
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Ingredient Database
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Expert Articles
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Our Mission
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-white transition-colors">
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 BeautySafe. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
