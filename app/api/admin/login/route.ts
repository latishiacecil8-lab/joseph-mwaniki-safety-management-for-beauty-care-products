import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Find admin
    const admin = await prisma.admin.findUnique({
      where: { email },
    })

    if (!admin?.password) {
  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}

const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Create JWT token
    const token = jwt.sign(
      { adminId: admin.id, email: admin.email, role: "admin" },
      process.env.JWT_SECRET || "fallback-secret",
      { expiresIn: "8h" },
    )

    // Remove password from response
    const { password: _, ...adminWithoutPassword } = admin

    return NextResponse.json({
      message: "Admin login successful",
      admin: adminWithoutPassword,
      token,
    })
  } catch (error) {
    console.error("Admin login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
