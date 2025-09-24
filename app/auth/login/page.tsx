"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { mockOrganizations } from "@/lib/mock-data"
import Link from "next/link"
import { Building2, Lock, Mail } from "lucide-react"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    organizationId: "",
    email: "",
    password: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    console.log("[v0] Login attempt with:", {
      organizationId: formData.organizationId,
      email: formData.email,
      availableOrgs: mockOrganizations.map((org) => ({ id: org.id, email: org.email })),
    })

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const organization = mockOrganizations.find(
      (org) => org.id === formData.organizationId && org.email === formData.email && org.password === formData.password,
    )

    console.log("[v0] Organization found:", !!organization)

    if (organization) {
      try {
        document.cookie = `authToken=mock-token; path=/; max-age=86400; SameSite=Lax`
        document.cookie = `organizationId=${organization.id}; path=/; max-age=86400; SameSite=Lax`
        document.cookie = `userEmail=${organization.email}; path=/; max-age=86400; SameSite=Lax`
        document.cookie = `userName=${organization.name}; path=/; max-age=86400; SameSite=Lax`

        // Keep localStorage as backup (but don't rely on it for auth)
        try {
          localStorage.setItem("authToken", "mock-token")
          localStorage.setItem("organizationId", organization.id)
          localStorage.setItem("userEmail", organization.email)
          localStorage.setItem("userName", organization.name)
        } catch (localStorageError) {
          console.warn("[v0] localStorage not available, using cookies only")
        }

        console.log("[v0] Auth data stored, redirecting to dashboard")

        toast({
          title: "Login successful",
          description: "Welcome to your organization dashboard",
        })

        window.location.replace("/dashboard")
      } catch (error) {
        console.error("[v0] Error storing auth data:", error)
        toast({
          title: "Login error",
          description: "Failed to store authentication data. Please try again.",
          variant: "destructive",
        })
      }
    } else {
      console.log("[v0] Login failed - invalid credentials")
      toast({
        title: "Login failed",
        description: "Invalid credentials. Please check your details.",
        variant: "destructive",
      })
    }

    setIsLoading(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 bg-card/95 backdrop-blur">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
            <Building2 className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-balance">Organization Login</CardTitle>
            <CardDescription className="text-muted-foreground">
              Enter your organization credentials to access the admin panel
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="organizationId" className="text-sm font-medium">
                Organization ID
              </Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="organizationId"
                  type="text"
                  placeholder="org-001"
                  value={formData.organizationId}
                  onChange={(e) => handleInputChange("organizationId", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@techcorp.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-11 font-medium" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>

            <div className="text-center">
              <Link href="/auth/forgot-password" className="text-sm text-primary hover:underline font-medium">
                Forgot your password?
              </Link>
            </div>
          </form>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground mb-2">Demo Credentials:</p>
            <div className="text-xs space-y-1 text-muted-foreground">
              <p>
                <strong>Organization ID:</strong> org-001
              </p>
              <p>
                <strong>Email:</strong> admin@techcorp.com
              </p>
              <p>
                <strong>Password:</strong> admin123
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
