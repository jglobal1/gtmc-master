import type React from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { UserSidebar } from "@/components/user/sidebar"

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Bypass auth checks for frontend development with mock data
  return (
    <div className="flex min-h-screen bg-background">
      <UserSidebar />
      <main className="flex-1 overflow-auto">
        <div className="md:p-8 p-4 pt-16 md:pt-8">{children}</div>
      </main>
    </div>
  )
}
