"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Bell } from "lucide-react"
import Link from "next/link"

interface DashboardStats {
  userName: string
  memberId: string
  totalLoanLimit: number
  totalContributions: number
  contributionsPaid: number
  contributionMonthsLeft: number
  shares: Array<{
    id: string
    name: string
    amount: number
    lastChargeDate: string
  }>
  recentTransactions: Array<{
    id: string
    type: string
    amount: number
    date: string
  }>
}

export default function UserDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"history" | "upcoming">("history")
  const supabase = createClient()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: user } = await supabase.auth.getUser()
        if (!user?.user) return

        // Fetch profile
        const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.user.id).single()

        // Fetch contributions
        const { data: contributions } = await supabase
          .from("contributions")
          .select("amount, created_at")
          .eq("user_id", user.user.id)
          .eq("status", "confirmed")

        // Fetch investments with plan details
        const { data: investments } = await supabase
          .from("investments")
          .select("*, plan:investment_plans(name)")
          .eq("user_id", user.user.id)
          .eq("status", "active")

        // Fetch recent transactions
        const { data: transactions } = await supabase
          .from("transactions")
          .select("*")
          .eq("user_id", user.user.id)
          .order("created_at", { ascending: false })
          .limit(5)

        const totalContributions = contributions?.reduce((sum, c) => sum + Number.parseFloat(c.amount || "0"), 0) || 0

        const contributionsPaid = totalContributions
        const targetAmount = profile?.contribution_target || 20000
        const monthsLeft = Math.max(0, Math.ceil((targetAmount - contributionsPaid) / (targetAmount / 12)))

        setStats({
          userName: `${profile?.first_name || "Member"} ${profile?.last_name || ""}`,
          memberId: profile?.id?.slice(0, 5) || "",
          totalLoanLimit: profile?.total_loan_limit || 120000,
          totalContributions: contributionsPaid,
          contributionsPaid: Math.min(contributionsPaid, targetAmount),
          contributionMonthsLeft: monthsLeft,
          shares:
            investments?.map((inv: any) => ({
              id: inv.id,
              name: inv.plan.name || "Investment Plan",
              amount: inv.amount,
              lastChargeDate: new Date(inv.last_charge_date || inv.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              }),
            })) || [],
          recentTransactions:
            transactions?.map((t: any) => ({
              id: t.id,
              type: t.transaction_type,
              amount: t.amount,
              date: new Date(t.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              }),
            })) || [],
        })
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-muted rounded-lg w-48 animate-pulse" />
      </div>
    )
  }

  if (!stats) {
    return <div>Unable to load dashboard</div>
  }

  const contributionPercentage = Math.min((stats.contributionsPaid / 20000) * 100, 100)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hello pf/{stats.memberId}</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Settings size={20} className="text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors relative">
            <Bell size={20} className="text-muted-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Total Loan Limit */}
        <Card className="bg-gradient-to-br from-green-600 to-green-700 border-0 text-white">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-green-100 mb-2">Total Loan Limit</p>
            <p className="text-4xl font-bold mb-3">₦ {stats.totalLoanLimit.toLocaleString()}</p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">12% Increase Target ↑</span>
            </div>
          </CardContent>
        </Card>

        {/* Contributions */}
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-4">Contributions</p>
            <p className="text-3xl font-bold text-foreground mb-6">₦{stats.totalContributions.toLocaleString()}</p>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Amount paid so far</span>
                <span className="font-semibold text-foreground">₦{stats.contributionsPaid.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Months left</span>
                <span className="font-semibold text-foreground">{stats.contributionMonthsLeft}</span>
              </div>

              {/* Progress Gauge */}
              <div className="mt-4">
                <div className="relative w-32 h-32 mx-auto mb-3">
                  <svg className="w-full h-full" viewBox="0 0 120 120">
                    {/* Background circle */}
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-muted"
                    />
                    {/* Progress circle */}
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeDasharray={`${(contributionPercentage / 100) * 314} 314`}
                      className="text-teal-500 transition-all"
                      style={{ transform: "rotate(-90deg)", transformOrigin: "60px 60px" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-semibold text-foreground">12K</span>
                  </div>
                </div>
                <p className="text-center text-xs text-muted-foreground">Contribution vs possible Loan</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shares */}
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-4">Shares</p>
            <div className="space-y-4">
              {stats.shares.map((share, idx) => (
                <div key={share.id} className="pb-4 border-b last:border-0 last:pb-0">
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-semibold text-foreground">{share.name}</span>
                    <span className="text-sm font-bold text-foreground">₦{Number(share.amount).toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Last Charge - {share.lastChargeDate}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 border-b mb-6">
            <button
              onClick={() => setActiveTab("history")}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "history"
                  ? "border-teal-500 text-teal-600"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              History
            </button>
            <button
              onClick={() => setActiveTab("upcoming")}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "upcoming"
                  ? "border-teal-500 text-teal-600"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Upcoming
            </button>
          </div>

          {stats.recentTransactions.length > 0 ? (
            <div className="space-y-3">
              {stats.recentTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground capitalize">{tx.type}</p>
                    <p className="text-xs text-muted-foreground">{tx.date}</p>
                  </div>
                  <p className="font-semibold text-foreground">₦{Number(tx.amount).toLocaleString()}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No transactions yet</p>
            </div>
          )}

          <Link
            href="/user/transactions"
            className="text-teal-600 text-sm font-medium mt-4 inline-block hover:underline"
          >
            View More →
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
