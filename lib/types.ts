// Core data types for the beauty care quiz app

export interface User {
  id: string
  email: string
  name: string
  isAdmin: boolean
  createdAt: Date
}

export interface Quiz {
  id: string
  title: string
  description: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
  questions: Question[]
}

export interface Question {
  id: string
  quizId: string
  text: string
  type: "multiple-choice" | "yes-no" | "rating"
  order: number
  options?: QuestionOption[]
  required: boolean
}

export interface QuestionOption {
  id: string
  questionId: string
  text: string
  value: string
  riskLevel: "low" | "medium" | "high"
  order: number
}

export interface QuizResponse {
  id: string
  quizId: string
  userId?: string
  sessionId: string
  answers: Answer[]
  completedAt: Date
  riskScore: number
  riskLevel: "low" | "medium" | "high"
}

export interface Answer {
  id: string
  questionId: string
  responseId: string
  selectedOptions: string[]
  textValue?: string
  numericValue?: number
}

export interface RiskAssessment {
  overallRisk: "low" | "medium" | "high"
  score: number
  maxScore: number
  categories: {
    skinSensitivity: number
    productUsage: number
    allergies: number
    lifestyle: number
  }
  recommendations: string[]
  warnings: string[]
}

export interface AdminStats {
  totalResponses: number
  averageRiskScore: number
  riskDistribution: {
    low: number
    medium: number
    high: number
  }
  popularAnswers: {
    questionId: string
    questionText: string
    answers: { text: string; count: number }[]
  }[]
}
