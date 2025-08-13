"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import {
  type AdminSession,
  getAdminSession,
  clearAdminSession,
  createAdminSession,
  authenticateAdmin,
} from "@/lib/auth"

interface AdminAuthContextType {
  session: AdminSession | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session on mount
    const existingSession = getAdminSession()
    setSession(existingSession)
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const user = authenticateAdmin(email, password)
      if (user) {
        const newSession = createAdminSession(user)
        setSession(newSession)
        return true
      }
      return false
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  const logout = () => {
    clearAdminSession()
    setSession(null)
  }

  const value: AdminAuthContextType = {
    session,
    isLoading,
    login,
    logout,
    isAuthenticated: session !== null,
  }

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (context === undefined) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider")
  }
  return context
}
