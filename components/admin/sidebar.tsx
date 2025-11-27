"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useState } from "react"

export function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/auth/login")
  }

  const menuItems = [
    { label: "Home", href: "/admin/dashboard" },
    { label: "Applications", href: "/admin/applications" },
    { label: "Loans", href: "/admin/loans" },
    { label: "Investment", href: "/admin/investments" },
    { label: "Transactions", href: "/admin/transactions" },
    { label: "Withdrawals", href: "/admin/withdrawals" },
    { label: "Marketplace", href: "/admin/marketplace" },
    { label: "Settings", href: "/admin/settings" },
    { label: "Logout", href: "/auth/login", logout: true },
  ]

  return (
    <>
      <aside className="fixed inset-y-0 left-0 w-56 bg-white border-r z-40">
        <div className="flex flex-col h-full">
          <div className="p-6 border-b">
            <Link href="/admin/dashboard" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold">GT</div>
              <div>
                <div className="font-semibold text-sm text-foreground">GTMC</div>
                <div className="text-xs text-muted-foreground">Admin</div>
              </div>
            </Link>
          </div>

          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const active = pathname === item.href
                if (item.logout) {
                  return (
                    <li key={item.href}>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-emerald-50 rounded-md"
                      >
                        {item.label}
                      </button>
                    </li>
                  )
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block px-4 py-2 text-sm rounded-md ${
                        active ? "bg-emerald-600 text-white" : "text-foreground hover:bg-emerald-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="p-4 border-t">
            <div className="text-xs text-muted-foreground">© GTMC</div>
          </div>
        </div>
      </aside>
    </>
  )
}
