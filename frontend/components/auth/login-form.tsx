"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"
import { Loader2, GraduationCap } from "lucide-react"

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { login } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent, role: string) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const roleEmail = `${role}@example.com`
      await login(roleEmail, password || "password")

      toast({
        title: "Login successful",
        description: `Welcome to the ${role} portal`,
      })

      // Redirect based on role
      const redirectPath = role === "admin" ? "/admin" : role === "vendor" ? "/vendor" : "/parent"
      router.push(redirectPath)
    } catch (error) {
      toast({
        title: "Login failed",
        description: "Please check your credentials and try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const QuickLoginButton = ({ role, label }: { role: string; label: string }) => (
    <Button
      onClick={(e) => handleSubmit(e, role)}
      disabled={isLoading}
      className="w-full"
      variant={role === "admin" ? "default" : "outline"}
    >
      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Login as {label}
    </Button>
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-heading">Student Smart Payment</CardTitle>
          <CardDescription>Choose your role to access the system</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="parent" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="parent">Parent</TabsTrigger>
              <TabsTrigger value="vendor">Vendor</TabsTrigger>
              <TabsTrigger value="admin">Admin</TabsTrigger>
            </TabsList>

            <TabsContent value="parent" className="space-y-4">
              <div className="space-y-2">
                <Label>Quick Demo Login</Label>
                <QuickLoginButton role="parent" label="Parent" />
              </div>
            </TabsContent>

            <TabsContent value="vendor" className="space-y-4">
              <div className="space-y-2">
                <Label>Quick Demo Login</Label>
                <QuickLoginButton role="vendor" label="Vendor" />
              </div>
            </TabsContent>

            <TabsContent value="admin" className="space-y-4">
              <div className="space-y-2">
                <Label>Quick Demo Login</Label>
                <QuickLoginButton role="admin" label="School Admin" />
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 pt-4 border-t">
            <form onSubmit={(e) => handleSubmit(e, "parent")} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Sign In
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
