"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      console.log("[v0] Starting login with email:", email)
      console.log("[v0] Supabase URL:", process.env.NEXT_PUBLIC_SUPABASE_URL)

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      console.log("[v0] Auth response:", { data, error })

      if (error) throw error

      // Determine the logged-in user. Different supabase methods return the user in
      // slightly different shapes so handle all common cases.
      let loggedInUser: any = data?.user ?? data?.session?.user

      // Fallback: try getUser() if the initial response didn't include the user
      if (!loggedInUser) {
        const getUserResult = await supabase.auth.getUser()
        loggedInUser = getUserResult?.data?.user
      }

      if (!loggedInUser) {
        // If we still don't have a user, surface a helpful error
        throw new Error("Could not determine logged in user after sign-in")
      }

      // POST the session to our server so it can set a secure cookie. This
      // allows server-side middleware and server components to see the
      // authenticated user. We try to read the session from the sign-in
      // response first and then fall back to getSession().
      const session = (data as any)?.session ?? (await supabase.auth.getSession()).data?.session
      if (session) {
        try {
          await fetch("/api/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ event: "SIGNED_IN", session }),
          })
        } catch (err) {
          console.warn("[v0] Warning: failed to set server auth cookie", err)
        }
      }

      // Get user profile to determine role (profile id is the auth.user id)
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", loggedInUser.id)
        .single()

      if (profileError) {
        console.warn("[v0] Could not load profile, redirecting to user dashboard", profileError)
        // If profile can't be loaded (missing RLS or missing row) still redirect to user area
        router.push("/user/dashboard")
        return
      }

      if ((profile as { role?: string })?.role === "admin") {
        router.push("/admin/dashboard")
      } else {
        router.push("/user/dashboard")
      }
    } catch (error: unknown) {
      console.log("[v0] Login error:", error)
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
       

          {/* Login Card */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Welcome Back</CardTitle>
              <CardDescription>Sign in to your GTMC account to manage your finances</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">PF/pin</Label>
                  <Input
                    id="email"
                    type="text"
                    placeholder="Your PF / pin"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                  />
                </div>

                {error && <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={isLoading} size="lg">
                  {isLoading ? "Signing in..." : "Login"}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm">
                {/* <span className="text-muted-foreground">Don&apos;t have an account? </span> */}
                {/* <Link href="/auth/sign-up" className="font-semibold text-primary hover:underline">
                  Sign up
                </Link> */}
              </div>
            </CardContent>
          </Card>

          {/* Demo Credentials */}
          {/*
            </div>
          </div> */}
        </div>
      </div>
    </div>
  )
}
