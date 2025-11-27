import { redirect } from "next/navigation"

export default function Home() {
  // Always send the root to the login page. This ensures when the app is
  // started locally users first land on the auth flow rather than an
  // admin/dashboard which may be confusing during development.
  redirect("/auth/login")
}
