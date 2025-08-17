"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth"
import { useOnlineStatus } from "@/lib/offline"
import { LoginForm } from "@/components/auth/login-form"

export default function HomePage() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()

  // Initialize online status listeners
  useOnlineStatus()

  useEffect(() => {
    if (isAuthenticated && user) {
      // Redirect to appropriate dashboard based on role
      const redirectPath = user.role === "admin" ? "/admin" : user.role === "vendor" ? "/vendor" : "/parent"
      router.push(redirectPath)
    }
  }, [isAuthenticated, user, router])

  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Redirecting...</p>
        </div>
      </div>
    )
  }

  return <LoginForm />
}
