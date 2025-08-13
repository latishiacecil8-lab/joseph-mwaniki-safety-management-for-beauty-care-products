import { PrismaClient, QuizType, QuestionType, RiskLevel, AdminRole } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting database seed...")

  // Create admin accounts
  console.log("👤 Creating admin accounts...")
  const hashedPassword = await bcrypt.hash("admin123", 10)

  const admin = await prisma.admin.upsert({
    where: { email: "admin@beautyquiz.com" },
    update: {},
    create: {
      email: "admin@beautyquiz.com",
      password: hashedPassword,
      name: "System Administrator",
      role: AdminRole.SUPER_ADMIN,
    },
  })

  const moderator = await prisma.admin.upsert({
    where: { email: "moderator@beautyquiz.com" },
    update: {},
    create: {
      email: "moderator@beautyquiz.com",
      password: await bcrypt.hash("moderator123", 10),
      name: "Content Moderator",
      role: AdminRole.MODERATOR,
    },
  })

  // Create comprehensive quiz
  console.log("📝 Creating comprehensive quiz...")
  const comprehensiveQuiz = await prisma.quiz.upsert({
    where: { id: "comprehensive-beauty-safety" },
    update: {},
    create: {
      id: "comprehensive-beauty-safety",
      title: "Comprehensive Beauty Safety Assessment",
      description: "A thorough evaluation of your beauty care practices and safety awareness.",
      type: QuizType.COMPREHENSIVE,
      isActive: true,
    },
  })

  // Create quick quiz
  console.log("⚡ Creating quick quiz...")
  const quickQuiz = await prisma.quiz.upsert({
    where: { id: "quick-beauty-check" },
    update: {},
    create: {
      id: "quick-beauty-check",
      title: "Quick Beauty Safety Check",
      description: "A fast assessment of your essential beauty safety practices.",
      type: QuizType.QUICK,
      isActive: true,
    },
  })

  // Create questions and answers
  console.log("❓ Creating questions and answers...")

  const questionsData = [
    {
      id: "q1",
      text: "How often do you research ingredients in beauty products before purchasing?",
      type: QuestionType.MULTIPLE_CHOICE,
      category: "Product Research",
      riskWeight: 1.5,
      answers: [
        { text: "Always - I check every ingredient", value: 0, isCorrect: true },
        { text: "Sometimes - Only for new brands", value: 1, isCorrect: false },
        { text: "Rarely - Only if I have concerns", value: 2, isCorrect: false },
        { text: "Never - I trust the brand", value: 3, isCorrect: false },
      ],
    },
    {
      id: "q2",
      text: "Do you perform patch tests before using new skincare products?",
      type: QuestionType.MULTIPLE_CHOICE,
      category: "Safety Testing",
      riskWeight: 2.0,
      answers: [
        { text: "Always - 24-48 hours before full use", value: 0, isCorrect: true },
        { text: "Sometimes - Only for sensitive areas", value: 1, isCorrect: false },
        { text: "Rarely - Only if I remember", value: 2, isCorrect: false },
        { text: "Never - I apply products directly", value: 3, isCorrect: false },
      ],
    },
    {
      id: "q3",
      text: "How do you clean your makeup brushes and tools?",
      type: QuestionType.MULTIPLE_CHOICE,
      category: "Hygiene Practices",
      riskWeight: 1.8,
      answers: [
        { text: "Deep clean weekly, spot clean after each use", value: 0, isCorrect: true },
        { text: "Clean weekly with brush cleanser", value: 1, isCorrect: false },
        { text: "Clean monthly or when they look dirty", value: 2, isCorrect: false },
        { text: "Rarely clean them", value: 3, isCorrect: false },
      ],
    },
    {
      id: "q4",
      text: "What do you do with expired beauty products?",
      type: QuestionType.MULTIPLE_CHOICE,
      category: "Product Management",
      riskWeight: 1.3,
      answers: [
        { text: "Dispose of them immediately when expired", value: 0, isCorrect: true },
        { text: "Use them until they smell or look different", value: 2, isCorrect: false },
        { text: "Keep using them if they seem fine", value: 3, isCorrect: false },
        { text: "I don't check expiration dates", value: 3, isCorrect: false },
      ],
    },
    {
      id: "q5",
      text: "How do you protect your skin from UV damage?",
      type: QuestionType.MULTIPLE_CHOICE,
      category: "Sun Protection",
      riskWeight: 2.2,
      answers: [
        { text: "Daily SPF 30+ and reapply every 2 hours", value: 0, isCorrect: true },
        { text: "Daily SPF but don't always reapply", value: 1, isCorrect: false },
        { text: "Only when going outside for extended periods", value: 2, isCorrect: false },
        { text: "Rarely or never use sunscreen", value: 3, isCorrect: false },
      ],
    },
  ]

  // Create questions, answers, and quiz relationships
  for (const questionData of questionsData) {
    const question = await prisma.question.upsert({
      where: { id: questionData.id },
      update: {},
      create: {
        id: questionData.id,
        text: questionData.text,
        type: questionData.type,
        category: questionData.category,
        riskWeight: questionData.riskWeight,
      },
    })

    // Create answers for this question
    for (let i = 0; i < questionData.answers.length; i++) {
      const answerData = questionData.answers[i]
      await prisma.answer.upsert({
        where: { id: `${questionData.id}-a${i + 1}` },
        update: {},
        create: {
          id: `${questionData.id}-a${i + 1}`,
          questionId: question.id,
          text: answerData.text,
          value: answerData.value,
          isCorrect: answerData.isCorrect,
        },
      })
    }

    // Add question to comprehensive quiz
    await prisma.quizQuestion.upsert({
      where: {
        quizId_questionId: {
          quizId: comprehensiveQuiz.id,
          questionId: question.id,
        },
      },
      update: {},
      create: {
        quizId: comprehensiveQuiz.id,
        questionId: question.id,
        order: Number.parseInt(questionData.id.replace("q", "")),
      },
    })

    // Add first 3 questions to quick quiz
    if (Number.parseInt(questionData.id.replace("q", "")) <= 3) {
      await prisma.quizQuestion.upsert({
        where: {
          quizId_questionId: {
            quizId: quickQuiz.id,
            questionId: question.id,
          },
        },
        update: {},
        create: {
          quizId: quickQuiz.id,
          questionId: question.id,
          order: Number.parseInt(questionData.id.replace("q", "")),
        },
      })
    }
  }

  // Create sample quiz responses for testing
  console.log("📊 Creating sample quiz responses...")

  const sampleResponses = [
    {
      quizId: comprehensiveQuiz.id,
      userName: "Sarah Johnson",
      userEmail: "sarah@example.com",
      totalScore: 2,
      maxScore: 15,
      riskLevel: RiskLevel.LOW,
    },
    {
      quizId: comprehensiveQuiz.id,
      userName: "Mike Chen",
      userEmail: "mike@example.com",
      totalScore: 8,
      maxScore: 15,
      riskLevel: RiskLevel.MODERATE,
    },
    {
      quizId: quickQuiz.id,
      userName: "Emma Davis",
      userEmail: "emma@example.com",
      totalScore: 7,
      maxScore: 9,
      riskLevel: RiskLevel.HIGH,
    },
  ]

  for (const responseData of sampleResponses) {
    await prisma.quizResponse.create({
      data: responseData,
    })
  }

  console.log("✅ Database seeded successfully!")
  console.log(`👤 Created admin: ${admin.email}`)
  console.log(`👤 Created moderator: ${moderator.email}`)
  console.log(`📝 Created ${questionsData.length} questions`)
  console.log(`🧪 Created 2 quizzes`)
  console.log(`📊 Created ${sampleResponses.length} sample responses`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
