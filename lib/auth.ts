// Admin authentication utilities
import { STORAGE_KEYS } from "./data"

export interface AdminUser {
  id: string
  email: string
  name: string
  role: "admin"
  lastLogin: Date
}

export interface AdminSession {
  user: AdminUser
  token: string
  expiresAt: Date
}

// Default admin credentials (in a real app, this would be in a secure database)
const DEFAULT_ADMIN = {
  email: "admin@beautysafe.com",
  password: "admin123", // In production, this would be hashed
  name: "Admin User",
}

export function authenticateAdmin(email: string, password: string): AdminUser | null {
  // Simple authentication check
  if (email === DEFAULT_ADMIN.email && password === DEFAULT_ADMIN.password) {
    return {
      id: "admin-1",
      email: DEFAULT_ADMIN.email,
      name: DEFAULT_ADMIN.name,
      role: "admin",
      lastLogin: new Date(),
    }
  }
  return null
}

export function createAdminSession(user: AdminUser): AdminSession {
  const token = generateToken()
  const expiresAt = new Date()
  expiresAt.setHours(expiresAt.getHours() + 8) // 8 hour session

  const session: AdminSession = {
    user,
    token,
    expiresAt,
  }

  // Store session in localStorage
  localStorage.setItem(STORAGE_KEYS.ADMIN_USER, JSON.stringify(session))

  return session
}

export function getAdminSession(): AdminSession | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_USER)
    if (!stored) return null

    const session: AdminSession = JSON.parse(stored)

    // Check if session is expired
    if (new Date() > new Date(session.expiresAt)) {
      clearAdminSession()
      return null
    }

    return session
  } catch {
    return null
  }
}

export function clearAdminSession(): void {
  localStorage.removeItem(STORAGE_KEYS.ADMIN_USER)
}

export function isAdminAuthenticated(): boolean {
  const session = getAdminSession()
  return session !== null
}

export function requireAdminAuth(): AdminSession {
  const session = getAdminSession()
  if (!session) {
    throw new Error("Admin authentication required")
  }
  return session
}

function generateToken(): string {
  return `admin-${Date.now()}-${Math.random().toString(36).substr(2, 16)}`
}

export function refreshAdminSession(): AdminSession | null {
  const session = getAdminSession()
  if (!session) return null

  // Extend session by 8 hours
  const newExpiresAt = new Date()
  newExpiresAt.setHours(newExpiresAt.getHours() + 8)

  const refreshedSession: AdminSession = {
    ...session,
    expiresAt: newExpiresAt,
  }

  localStorage.setItem(STORAGE_KEYS.ADMIN_USER, JSON.stringify(refreshedSession))
  return refreshedSession
}
