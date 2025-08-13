// Seed script to generate comprehensive beauty care quiz questions
import type { Quiz } from "../lib/types"

// Extended quiz with more comprehensive questions
export const comprehensiveBeautyQuiz: Quiz = {
  id: "comprehensive-beauty-safety-quiz",
  title: "Comprehensive Beauty Care Safety Assessment",
  description: "A thorough evaluation of your beauty care practices, product knowledge, and safety awareness",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
  questions: [
    // Existing questions from mock data
    {
      id: "q1",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "How often do you patch test new beauty products before using them?",
      type: "multiple-choice",
      order: 1,
      required: true,
      options: [
        {
          id: "q1-o1",
          questionId: "q1",
          text: "Always - I test every new product",
          value: "always",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q1-o2",
          questionId: "q1",
          text: "Sometimes - Only for products I'm unsure about",
          value: "sometimes",
          riskLevel: "medium",
          order: 2,
        },
        {
          id: "q1-o3",
          questionId: "q1",
          text: "Rarely - Only if I remember",
          value: "rarely",
          riskLevel: "high",
          order: 3,
        },
        {
          id: "q1-o4",
          questionId: "q1",
          text: "Never - I use products immediately",
          value: "never",
          riskLevel: "high",
          order: 4,
        },
      ],
    },
    {
      id: "q2",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "Do you have any known allergies to cosmetic ingredients?",
      type: "multiple-choice",
      order: 2,
      required: true,
      options: [
        {
          id: "q2-o1",
          questionId: "q2",
          text: "Yes, I have documented allergies and avoid those ingredients",
          value: "yes-documented",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q2-o2",
          questionId: "q2",
          text: "Yes, but I'm not always careful about checking ingredients",
          value: "yes-not-careful",
          riskLevel: "high",
          order: 2,
        },
        {
          id: "q2-o3",
          questionId: "q2",
          text: "I suspect I might have some, but haven't been tested",
          value: "suspect",
          riskLevel: "medium",
          order: 3,
        },
        {
          id: "q2-o4",
          questionId: "q2",
          text: "No known allergies",
          value: "no-allergies",
          riskLevel: "low",
          order: 4,
        },
      ],
    },
    // New comprehensive questions
    {
      id: "q6",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "How do you research new beauty products before purchasing?",
      type: "multiple-choice",
      order: 6,
      required: true,
      options: [
        {
          id: "q6-o1",
          questionId: "q6",
          text: "I thoroughly research ingredients, read reviews, and check safety databases",
          value: "thorough-research",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q6-o2",
          questionId: "q6",
          text: "I read some reviews and check basic information",
          value: "basic-research",
          riskLevel: "medium",
          order: 2,
        },
        {
          id: "q6-o3",
          questionId: "q6",
          text: "I rely mainly on brand reputation or recommendations",
          value: "brand-based",
          riskLevel: "medium",
          order: 3,
        },
        {
          id: "q6-o4",
          questionId: "q6",
          text: "I buy based on packaging, price, or impulse",
          value: "impulse-buying",
          riskLevel: "high",
          order: 4,
        },
      ],
    },
    {
      id: "q7",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "How often do you clean your makeup brushes and tools?",
      type: "multiple-choice",
      order: 7,
      required: true,
      options: [
        {
          id: "q7-o1",
          questionId: "q7",
          text: "After every use or daily",
          value: "daily",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q7-o2",
          questionId: "q7",
          text: "Weekly",
          value: "weekly",
          riskLevel: "low",
          order: 2,
        },
        {
          id: "q7-o3",
          questionId: "q7",
          text: "Monthly or when I remember",
          value: "monthly",
          riskLevel: "medium",
          order: 3,
        },
        {
          id: "q7-o4",
          questionId: "q7",
          text: "Rarely or never",
          value: "rarely",
          riskLevel: "high",
          order: 4,
        },
      ],
    },
    {
      id: "q8",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "Do you share beauty products with others?",
      type: "multiple-choice",
      order: 8,
      required: true,
      options: [
        {
          id: "q8-o1",
          questionId: "q8",
          text: "Never - I only use my own products",
          value: "never-share",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q8-o2",
          questionId: "q8",
          text: "Only non-contact items like nail polish",
          value: "limited-sharing",
          riskLevel: "low",
          order: 2,
        },
        {
          id: "q8-o3",
          questionId: "q8",
          text: "Sometimes with close family/friends",
          value: "sometimes-share",
          riskLevel: "medium",
          order: 3,
        },
        {
          id: "q8-o4",
          questionId: "q8",
          text: "Yes, I regularly share all types of products",
          value: "regular-sharing",
          riskLevel: "high",
          order: 4,
        },
      ],
    },
    {
      id: "q9",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "How do you handle beauty product reactions or irritations?",
      type: "multiple-choice",
      order: 9,
      required: true,
      options: [
        {
          id: "q9-o1",
          questionId: "q9",
          text: "Stop use immediately and seek medical advice if severe",
          value: "immediate-stop",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q9-o2",
          questionId: "q9",
          text: "Stop use and monitor the reaction",
          value: "stop-monitor",
          riskLevel: "low",
          order: 2,
        },
        {
          id: "q9-o3",
          questionId: "q9",
          text: "Reduce frequency of use but continue using",
          value: "reduce-use",
          riskLevel: "medium",
          order: 3,
        },
        {
          id: "q9-o4",
          questionId: "q9",
          text: "Continue using - reactions usually go away",
          value: "continue-use",
          riskLevel: "high",
          order: 4,
        },
      ],
    },
    {
      id: "q10",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "How aware are you of potentially harmful ingredients in cosmetics?",
      type: "multiple-choice",
      order: 10,
      required: true,
      options: [
        {
          id: "q10-o1",
          questionId: "q10",
          text: "Very aware - I actively avoid harmful ingredients",
          value: "very-aware",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q10-o2",
          questionId: "q10",
          text: "Somewhat aware - I know some ingredients to avoid",
          value: "somewhat-aware",
          riskLevel: "medium",
          order: 2,
        },
        {
          id: "q10-o3",
          questionId: "q10",
          text: "Limited awareness - I've heard of some concerns",
          value: "limited-awareness",
          riskLevel: "medium",
          order: 3,
        },
        {
          id: "q10-o4",
          questionId: "q10",
          text: "Not aware - I don't pay attention to ingredients",
          value: "not-aware",
          riskLevel: "high",
          order: 4,
        },
      ],
    },
    {
      id: "q11",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "Do you follow proper sun protection practices with your beauty routine?",
      type: "multiple-choice",
      order: 11,
      required: true,
      options: [
        {
          id: "q11-o1",
          questionId: "q11",
          text: "Always use SPF and reapply throughout the day",
          value: "excellent-sun-protection",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q11-o2",
          questionId: "q11",
          text: "Usually use SPF in my daily routine",
          value: "good-sun-protection",
          riskLevel: "low",
          order: 2,
        },
        {
          id: "q11-o3",
          questionId: "q11",
          text: "Sometimes use SPF, mainly in summer",
          value: "occasional-sun-protection",
          riskLevel: "medium",
          order: 3,
        },
        {
          id: "q11-o4",
          questionId: "q11",
          text: "Rarely or never use sun protection",
          value: "poor-sun-protection",
          riskLevel: "high",
          order: 4,
        },
      ],
    },
    {
      id: "q12",
      quizId: "comprehensive-beauty-safety-quiz",
      text: "How do you dispose of old or expired beauty products?",
      type: "multiple-choice",
      order: 12,
      required: true,
      options: [
        {
          id: "q12-o1",
          questionId: "q12",
          text: "I research proper disposal methods and follow them",
          value: "proper-disposal",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "q12-o2",
          questionId: "q12",
          text: "I throw them in regular trash",
          value: "regular-trash",
          riskLevel: "medium",
          order: 2,
        },
        {
          id: "q12-o3",
          questionId: "q12",
          text: "I keep them until they're completely empty",
          value: "use-completely",
          riskLevel: "high",
          order: 3,
        },
        {
          id: "q12-o4",
          questionId: "q12",
          text: "I don't usually dispose of products",
          value: "dont-dispose",
          riskLevel: "high",
          order: 4,
        },
      ],
    },
  ],
}

// Quick assessment quiz for users who want a shorter version
export const quickBeautyQuiz: Quiz = {
  id: "quick-beauty-safety-quiz",
  title: "Quick Beauty Safety Check",
  description: "A fast 5-question assessment of your essential beauty safety practices",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
  questions: [
    {
      id: "qq1",
      quizId: "quick-beauty-safety-quiz",
      text: "Do you patch test new products?",
      type: "yes-no",
      order: 1,
      required: true,
      options: [
        {
          id: "qq1-o1",
          questionId: "qq1",
          text: "Yes, always or usually",
          value: "yes",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "qq1-o2",
          questionId: "qq1",
          text: "No, rarely or never",
          value: "no",
          riskLevel: "high",
          order: 2,
        },
      ],
    },
    {
      id: "qq2",
      quizId: "quick-beauty-safety-quiz",
      text: "Do you check expiration dates on your beauty products?",
      type: "yes-no",
      order: 2,
      required: true,
      options: [
        {
          id: "qq2-o1",
          questionId: "qq2",
          text: "Yes, regularly",
          value: "yes",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "qq2-o2",
          questionId: "qq2",
          text: "No, rarely or never",
          value: "no",
          riskLevel: "high",
          order: 2,
        },
      ],
    },
    {
      id: "qq3",
      quizId: "quick-beauty-safety-quiz",
      text: "Are you aware of your skin sensitivities and allergies?",
      type: "yes-no",
      order: 3,
      required: true,
      options: [
        {
          id: "qq3-o1",
          questionId: "qq3",
          text: "Yes, I know what to avoid",
          value: "yes",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "qq3-o2",
          questionId: "qq3",
          text: "No, I'm not sure",
          value: "no",
          riskLevel: "medium",
          order: 2,
        },
      ],
    },
    {
      id: "qq4",
      quizId: "quick-beauty-safety-quiz",
      text: "Do you clean your makeup tools regularly?",
      type: "yes-no",
      order: 4,
      required: true,
      options: [
        {
          id: "qq4-o1",
          questionId: "qq4",
          text: "Yes, weekly or more often",
          value: "yes",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "qq4-o2",
          questionId: "qq4",
          text: "No, rarely or never",
          value: "no",
          riskLevel: "high",
          order: 2,
        },
      ],
    },
    {
      id: "qq5",
      quizId: "quick-beauty-safety-quiz",
      text: "Do you research products before buying them?",
      type: "yes-no",
      order: 5,
      required: true,
      options: [
        {
          id: "qq5-o1",
          questionId: "qq5",
          text: "Yes, I read reviews and check ingredients",
          value: "yes",
          riskLevel: "low",
          order: 1,
        },
        {
          id: "qq5-o2",
          questionId: "qq5",
          text: "No, I buy based on other factors",
          value: "no",
          riskLevel: "medium",
          order: 2,
        },
      ],
    },
  ],
}

// Function to initialize quiz data in localStorage
export function seedQuizData(): void {
  const quizzes = [comprehensiveBeautyQuiz, quickBeautyQuiz]

  // Store available quizzes
  localStorage.setItem("beauty-quiz-available", JSON.stringify(quizzes))

  console.log("✅ Quiz data seeded successfully!")
  console.log(`📊 Added ${quizzes.length} quizzes:`)
  quizzes.forEach((quiz) => {
    console.log(`   - ${quiz.title} (${quiz.questions.length} questions)`)
  })
}

// Function to get all available quizzes
export function getAvailableQuizzes(): Quiz[] {
  const stored = localStorage.getItem("beauty-quiz-available")
  return stored ? JSON.parse(stored) : [comprehensiveBeautyQuiz, quickBeautyQuiz]
}

// Run seed function if this script is executed directly
if (typeof window !== "undefined") {
  seedQuizData()
}
