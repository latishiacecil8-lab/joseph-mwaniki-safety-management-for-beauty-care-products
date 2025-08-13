// Mock data and data management functions
import type { Quiz, QuizResponse, Answer } from "./types"
import { getAvailableQuizzes } from "../scripts/seed-quiz-data"

// Mock quiz data
// export const mockQuiz: Quiz = {
//   id: "beauty-safety-quiz-1",
//   title: "Beauty Care Safety Assessment",
//   description: "Discover your beauty care risk level and get personalized safety recommendations",
//   isActive: true,
//   createdAt: new Date("2024-01-01"),
//   updatedAt: new Date("2024-01-01"),
//   questions: [
//     {
//       id: "q1",
//       quizId: "beauty-safety-quiz-1",
//       text: "How often do you patch test new beauty products before using them?",
//       type: "multiple-choice",
//       order: 1,
//       required: true,
//       options: [
//         {
//           id: "q1-o1",
//           questionId: "q1",
//           text: "Always - I test every new product",
//           value: "always",
//           riskLevel: "low",
//           order: 1,
//         },
//         {
//           id: "q1-o2",
//           questionId: "q1",
//           text: "Sometimes - Only for products I'm unsure about",
//           value: "sometimes",
//           riskLevel: "medium",
//           order: 2,
//         },
//         {
//           id: "q1-o3",
//           questionId: "q1",
//           text: "Rarely - Only if I remember",
//           value: "rarely",
//           riskLevel: "high",
//           order: 3,
//         },
//         {
//           id: "q1-o4",
//           questionId: "q1",
//           text: "Never - I use products immediately",
//           value: "never",
//           riskLevel: "high",
//           order: 4,
//         },
//       ],
//     },
//     {
//       id: "q2",
//       quizId: "beauty-safety-quiz-1",
//       text: "Do you have any known allergies to cosmetic ingredients?",
//       type: "multiple-choice",
//       order: 2,
//       required: true,
//       options: [
//         {
//           id: "q2-o1",
//           questionId: "q2",
//           text: "Yes, I have documented allergies and avoid those ingredients",
//           value: "yes-documented",
//           riskLevel: "low",
//           order: 1,
//         },
//         {
//           id: "q2-o2",
//           questionId: "q2",
//           text: "Yes, but I'm not always careful about checking ingredients",
//           value: "yes-not-careful",
//           riskLevel: "high",
//           order: 2,
//         },
//         {
//           id: "q2-o3",
//           questionId: "q2",
//           text: "I suspect I might have some, but haven't been tested",
//           value: "suspect",
//           riskLevel: "medium",
//           order: 3,
//         },
//         {
//           id: "q2-o4",
//           questionId: "q2",
//           text: "No known allergies",
//           value: "no-allergies",
//           riskLevel: "low",
//           order: 4,
//         },
//       ],
//     },
//     {
//       id: "q3",
//       quizId: "beauty-safety-quiz-1",
//       text: "How do you typically store your beauty products?",
//       type: "multiple-choice",
//       order: 3,
//       required: true,
//       options: [
//         {
//           id: "q3-o1",
//           questionId: "q3",
//           text: "In a cool, dry place away from sunlight",
//           value: "proper-storage",
//           riskLevel: "low",
//           order: 1,
//         },
//         {
//           id: "q3-o2",
//           questionId: "q3",
//           text: "In the bathroom cabinet",
//           value: "bathroom-cabinet",
//           riskLevel: "medium",
//           order: 2,
//         },
//         {
//           id: "q3-o3",
//           questionId: "q3",
//           text: "On the bathroom counter or windowsill",
//           value: "bathroom-counter",
//           riskLevel: "high",
//           order: 3,
//         },
//         {
//           id: "q3-o4",
//           questionId: "q3",
//           text: "Wherever is convenient - I don't think about storage",
//           value: "anywhere",
//           riskLevel: "high",
//           order: 4,
//         },
//       ],
//     },
//     {
//       id: "q4",
//       quizId: "beauty-safety-quiz-1",
//       text: "How often do you check expiration dates on your beauty products?",
//       type: "multiple-choice",
//       order: 4,
//       required: true,
//       options: [
//         {
//           id: "q4-o1",
//           questionId: "q4",
//           text: "Always - I regularly check and dispose of expired products",
//           value: "always-check",
//           riskLevel: "low",
//           order: 1,
//         },
//         {
//           id: "q4-o2",
//           questionId: "q4",
//           text: "Sometimes - When I remember or notice changes",
//           value: "sometimes-check",
//           riskLevel: "medium",
//           order: 2,
//         },
//         {
//           id: "q4-o3",
//           questionId: "q4",
//           text: "Rarely - Only if something seems off",
//           value: "rarely-check",
//           riskLevel: "high",
//           order: 3,
//         },
//         {
//           id: "q4-o4",
//           questionId: "q4",
//           text: "Never - I use products until they're gone",
//           value: "never-check",
//           riskLevel: "high",
//           order: 4,
//         },
//       ],
//     },
//     {
//       id: "q5",
//       quizId: "beauty-safety-quiz-1",
//       text: "Do you have sensitive skin?",
//       type: "multiple-choice",
//       order: 5,
//       required: true,
//       options: [
//         {
//           id: "q5-o1",
//           questionId: "q5",
//           text: "Yes, very sensitive - I use only gentle, hypoallergenic products",
//           value: "very-sensitive",
//           riskLevel: "medium",
//           order: 1,
//         },
//         {
//           id: "q5-o2",
//           questionId: "q5",
//           text: "Somewhat sensitive - Some products cause reactions",
//           value: "somewhat-sensitive",
//           riskLevel: "medium",
//           order: 2,
//         },
//         {
//           id: "q5-o3",
//           questionId: "q5",
//           text: "Not particularly sensitive",
//           value: "not-sensitive",
//           riskLevel: "low",
//           order: 3,
//         },
//         {
//           id: "q5-o4",
//           questionId: "q5",
//           text: "I'm not sure about my skin sensitivity",
//           value: "unsure",
//           riskLevel: "medium",
//           order: 4,
//         },
//       ],
//     },
//   ],
// }

// Local storage keys
export const STORAGE_KEYS = {
  QUIZ_RESPONSES: "beauty-quiz-responses",
  ADMIN_USER: "beauty-quiz-admin",
  CURRENT_SESSION: "beauty-quiz-session",
} as const

// Data management functions
export function saveQuizResponse(response: QuizResponse): void {
  const responses = getQuizResponses()
  responses.push(response)
  localStorage.setItem(STORAGE_KEYS.QUIZ_RESPONSES, JSON.stringify(responses))
}

export function getQuizResponses(): QuizResponse[] {
  const stored = localStorage.getItem(STORAGE_KEYS.QUIZ_RESPONSES)
  return stored ? JSON.parse(stored) : []
}

export function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function calculateRiskScore(answers: Answer[], quiz: Quiz): { score: number; level: "low" | "medium" | "high" } {
  let totalRisk = 0
  let maxRisk = 0

  answers.forEach((answer) => {
    const question = quiz.questions.find((q) => q.id === answer.questionId)
    if (!question?.options) return

    answer.selectedOptions.forEach((optionId) => {
      const option = question.options?.find((o) => o.id === optionId)
      if (option) {
        const riskValue = option.riskLevel === "high" ? 3 : option.riskLevel === "medium" ? 2 : 1
        totalRisk += riskValue
      }
    })

    maxRisk += 3 // Maximum risk per question
  })

  const score = Math.round((totalRisk / maxRisk) * 100)
  const level = score >= 70 ? "high" : score >= 40 ? "medium" : "low"

  return { score, level }
}

export function getRecommendations(riskLevel: "low" | "medium" | "high", answers: Answer[]): string[] {
  const recommendations: string[] = []

  if (riskLevel === "high") {
    recommendations.push(
      "Always patch test new products on a small area of skin 24-48 hours before full use",
      "Consult with a dermatologist about your beauty routine and any skin sensitivities",
      "Keep a detailed log of products that cause reactions to identify patterns",
      "Store products in cool, dry places away from direct sunlight and heat sources",
      "Check expiration dates regularly and dispose of expired products immediately",
      "Clean makeup brushes and tools at least weekly to prevent bacterial buildup",
      "Research ingredients in new products before purchasing, especially if you have sensitive skin",
    )
  } else if (riskLevel === "medium") {
    recommendations.push(
      "Consider patch testing products, especially if you have sensitive skin or are trying new brands",
      "Pay closer attention to ingredient lists and avoid known irritants",
      "Improve product storage conditions to maintain effectiveness and prevent contamination",
      "Be more mindful of expiration dates and product shelf life",
      "Establish a regular cleaning routine for makeup tools and applicators",
      "Keep track of products that work well for your skin type",
    )
  } else {
    recommendations.push(
      "Continue your current safe practices - you're doing an excellent job!",
      "Stay informed about new beauty safety guidelines and ingredient research",
      "Consider sharing your knowledge with friends and family to help them improve their routines",
      "Periodically review your routine to ensure you're maintaining these good habits",
      "Keep up with regular product maintenance and storage practices",
    )
  }

  return recommendations
}

export function getQuiz(quizId?: string): Quiz {
  const availableQuizzes = getAvailableQuizzes()

  if (quizId) {
    const quiz = availableQuizzes.find((q) => q.id === quizId)
    return quiz || availableQuizzes[0]
  }

  // Return comprehensive quiz by default
  return availableQuizzes.find((q) => q.id === "comprehensive-beauty-safety-quiz") || availableQuizzes[0]
}

export function getAllQuizzes(): Quiz[] {
  return getAvailableQuizzes()
}
