"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/user/empty-state"
import { TrendingUp } from "lucide-react"
import Link from "next/link"

export default function InvestmentsPage() {
  const [investments, setInvestments] = useState<any[]>([])
  const [totalValue, setTotalValue] = useState(0)
  const [plans, setPlans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: user } = await supabase.auth.getUser()
        if (!user?.user) return

        // Fetch user investments
        const { data: investmentData } = await supabase
          .from("investments")
          .select("*")
          .eq("user_id", user.user.id)
          .order("created_at", { ascending: false })

        setInvestments(investmentData || [])

        const total = investmentData?.reduce((sum, i) => sum + Number.parseFloat(i.amount || "0"), 0) || 0
        setTotalValue(total)

        // Fetch available plans
        const { data: planData } = await supabase.from("investment_plans").select("*").eq("status", "active")

        setPlans(planData || [])
      } catch (error) {
        console.error("Error fetching investments:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return <div className="animate-pulse">Loading...</div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Investments</h1>
          <p className="text-muted-foreground mt-2">Grow your wealth with our investment plans</p>
        </div>
      </div>

      {/* Total Value */}
      {investments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Investment Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Total Invested: <span className="text-2xl font-bold text-accent">₦{totalValue.toLocaleString()}</span>
            </p>
          </CardContent>
        </Card>
      )}

      {/* Available Plans */}
      {plans.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-foreground mb-4">Available Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plans.map((plan) => (
              <Card key={plan.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Min. Amount</p>
                      <p className="font-bold text-foreground">
                        ₦{Number.parseFloat(plan.min_amount).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Expected Return</p>
                      <p className="font-bold text-accent">{plan.expected_return}%</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="font-bold text-foreground">{plan.duration_months} months</p>
                  </div>
                  <Link href={`/user/investments/invest/${plan.id}`}>
                    <Button className="w-full" size="sm">
                      Invest Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* User Investments */}
      {investments.length > 0 ? (
        <div>
          <h2 className="text-xl font-bold text-foreground mb-4">Your Investments</h2>
          <div className="space-y-3">
            {investments.map((investment) => (
              <Card key={investment.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">
                        ₦{Number.parseFloat(investment.amount).toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Returns: ₦{Number.parseFloat(investment.returns || "0").toLocaleString()}
                      </p>
                    </div>
                    <Badge variant={investment.status === "active" ? "default" : "secondary"}>
                      {investment.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : plans.length === 0 ? (
        <EmptyState
          icon={<TrendingUp size={40} className="text-muted-foreground" />}
          title="No investment plans available"
          description="Check back later for available investment opportunities"
        />
      ) : (
        <EmptyState
          icon={<TrendingUp size={40} className="text-muted-foreground" />}
          title="No investments yet"
          description="Start investing with one of our available plans above"
        />
      )}
    </div>
  )
}
