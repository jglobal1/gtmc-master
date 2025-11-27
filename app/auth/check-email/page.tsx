import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function CheckEmailPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          {/* Logo Section */}
          <div className="text-center space-y-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground mx-auto font-bold text-xl">
              ✓
            </div>
            <h1 className="text-2xl font-bold text-foreground">Check Your Email</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Verify Your Account</CardTitle>
              <CardDescription>We sent a confirmation link to your email address</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Click the verification link in your email to confirm your account and get started with GTMC.
              </p>
              <p className="text-sm text-muted-foreground">
                Don&apos;t see the email? Check your spam folder or{" "}
                <Link href="/auth/sign-up" className="text-primary hover:underline">
                  try signing up again
                </Link>
                .
              </p>
              <Link
                href="/auth/login"
                className="block text-center text-sm font-semibold text-primary hover:underline mt-6"
              >
                Back to Login
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
