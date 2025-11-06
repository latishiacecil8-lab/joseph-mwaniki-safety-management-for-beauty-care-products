import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { email, password, firstName, lastName } = await request.json()

    // Check if admin already exists
    const existingAdmin = await prisma.admin.findUnique({
      where: { email },
    })

    if (existingAdmin) {
      return NextResponse.json({ error: "Admin already exists" }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create admin
    const admin = await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
      },
    })

    // Remove password from response
    const { password: _, ...adminWithoutPassword } = admin

    return NextResponse.json({
      message: "Admin created successfully",
      admin: adminWithoutPassword,
    })
  } catch (error) {
    console.error("Admin registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
