"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Building2, Lock, Mail, TrendingUp, Users, BarChart3, CheckCircle2 } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    console.log("[v0] Login attempt:", { email })

    try {
      const success = await login(email, password)
      console.log("[v0] Login result:", success)

      if (success) {
        console.log("[v0] Login successful, redirecting to dashboard")
        router.push("/dashboard")
      } else {
        setError("Invalid email or password. Please check your credentials and try again.")
      }
    } catch (err) {
      console.error("[v0] Login error:", err)
      setError("An error occurred during login. Please try again.")
    }

    setIsLoading(false)
  }

  const quickLogin = (demoEmail: string) => {
    setEmail(demoEmail)
    setPassword("password")
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">CRM Pro</span>
          </div>

          <div className="space-y-6 mt-16">
            <h1 className="text-5xl font-bold text-white leading-tight">
              Manage Your Leads
              <br />
              <span className="text-blue-200">Close More Deals</span>
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed max-w-md">
              Streamline your sales process with our powerful CRM platform. Track leads, automate follow-ups, and grow
              your business.
            </p>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <TrendingUp className="w-6 h-6 text-white mb-2" />
              <div className="text-2xl font-bold text-white">98%</div>
              <div className="text-sm text-blue-100">Success Rate</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Users className="w-6 h-6 text-white mb-2" />
              <div className="text-2xl font-bold text-white">5K+</div>
              <div className="text-sm text-blue-100">Active Users</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <BarChart3 className="w-6 h-6 text-white mb-2" />
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-sm text-blue-100">Support</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-white">
              <CheckCircle2 className="w-5 h-5 text-blue-200" />
              <span className="text-sm">Advanced lead tracking and analytics</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle2 className="w-5 h-5 text-blue-200" />
              <span className="text-sm">Automated follow-up reminders</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <CheckCircle2 className="w-5 h-5 text-blue-200" />
              <span className="text-sm">Role-based access control</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Building2 className="w-7 h-7 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">CRM Pro</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
            <p className="text-muted-foreground">Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <button type="button" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>
            </div>

            {error && (
              <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full h-11 text-base" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Demo Accounts</span>
            </div>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => quickLogin("admin@crm.com")}
              className="w-full p-3 text-left border rounded-lg hover:bg-accent hover:border-primary transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">Admin Account</div>
                  <div className="text-xs text-muted-foreground">admin@crm.com</div>
                </div>
                <div className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Full Access</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => quickLogin("manager@crm.com")}
              className="w-full p-3 text-left border rounded-lg hover:bg-accent hover:border-primary transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">Manager Account</div>
                  <div className="text-xs text-muted-foreground">manager@crm.com</div>
                </div>
                <div className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Manager</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => quickLogin("sales@crm.com")}
              className="w-full p-3 text-left border rounded-lg hover:bg-accent hover:border-primary transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">Sales Account</div>
                  <div className="text-xs text-muted-foreground">sales@crm.com</div>
                </div>
                <div className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Sales</div>
              </div>
            </button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            All demo accounts use password: <span className="font-mono font-medium">password</span>
          </p>
        </div>
      </div>
    </div>
  )
}
