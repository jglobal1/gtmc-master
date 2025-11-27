import type React from "react"
import { redirect } from "next/navigation"
import { Bell, Settings } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { AdminSidebar } from "@/components/admin/sidebar"
import { Button } from "@/components/ui/button"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Bypass auth checks for frontend development with mock data
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AdminSidebar />
      
      {/* Fixed Header */}
      <div className="fixed top-0 left-56 right-0 z-40 border-b border-border bg-background">
        <div className="flex items-center justify-between md:p-8 p-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Hello Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            {/* Notification Icon */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="relative h-10 w-10"
              >
                <Bell size={20} />
                <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  3
                </span>
              </Button>
            </div>

            {/* Settings Icon */}
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10"
            >
              <Settings size={20} />
            </Button>
          </div>
        </div>
      </div>

      <main className="flex-1 ml-56 overflow-auto pt-20">
        <div className="md:p-8 p-4">{children}</div>
      </main>
    </div>
  )
}
