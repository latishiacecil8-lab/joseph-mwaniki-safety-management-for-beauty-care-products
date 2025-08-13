"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAdminAuth } from "@/hooks/use-admin-auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, ArrowRight } from "lucide-react"
import Link from "next/link"

interface AdminRouteGuardProps {
  children: React.ReactNode
}

export function AdminRouteGuard({ children }: AdminRouteGuardProps) {
  const { isAuthenticated, isLoading } = useAdminAuth()
  const router = useRouter()
  const [showUnauthorized, setShowUnauthorized] = useState(false)

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Show unauthorized message briefly, then redirect
      setShowUnauthorized(true)
      const timer = setTimeout(() => {
        router.push("/admin/login")
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Checking authentication...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    if (showUnauthorized) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <Shield className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <CardTitle>Access Restricted</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-slate-600 mb-6">You need to be logged in as an administrator to access this page.</p>
              <p className="text-sm text-slate-500 mb-4">Redirecting to login page...</p>
              <Button asChild>
                <Link href="/admin/login">
                  Go to Login
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      )
    }
    return null
  }

  return <>{children}</>
}
