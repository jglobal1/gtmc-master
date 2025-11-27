"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/user/empty-state"
import { ArrowDownLeft, Plus } from "lucide-react"
import Link from "next/link"

export default function WithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<any[]>([])
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: user } = await supabase.auth.getUser()
        if (!user?.user) return

        // Fetch user profile
        const { data: profileData } = await supabase.from("profiles").select("*").eq("id", user.user.id).single()

        setProfile(profileData)

        // Fetch withdrawals
        const { data } = await supabase
          .from("withdrawals")
          .select("*")
          .eq("user_id", user.user.id)
          .order("created_at", { ascending: false })

        setWithdrawals(data || [])
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return <div className="animate-pulse">Loading...</div>
  }

  // Check if user is eligible for withdrawal (minimum 2 years in service)
  const isEligible = profile?.years_in_service >= 2

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Withdrawals</h1>
          <p className="text-muted-foreground mt-2">Manage your withdrawal requests</p>
        </div>
        {isEligible && (
          <Link href="/user/withdrawals/new">
            <Button size="lg">
              <Plus className="mr-2 h-4 w-4" />
              Request Withdrawal
            </Button>
          </Link>
        )}
      </div>

      {/* Eligibility Notice */}
      {!isEligible && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="pt-6">
            <p className="text-sm text-destructive font-medium">
              Withdrawals are only available to members with a minimum of two years remaining in service.
              {profile?.years_in_service && <span> You have {profile.years_in_service} year(s) in service.</span>}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Withdrawals List */}
      {withdrawals.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Withdrawal Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {withdrawals.map((withdrawal) => (
                <div
                  key={withdrawal.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-lg">
                      <ArrowDownLeft size={20} className="text-destructive" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        ₦{Number.parseFloat(withdrawal.amount).toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">{withdrawal.reason || "Withdrawal request"}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={
                        withdrawal.status === "approved"
                          ? "default"
                          : withdrawal.status === "pending"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {withdrawal.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(withdrawal.requested_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        <EmptyState
          icon={<ArrowDownLeft size={40} className="text-muted-foreground" />}
          title="No withdrawals yet"
          description={
            isEligible ? "Request a withdrawal from your account" : "You are not eligible for withdrawals at this time"
          }
          actionLabel={isEligible ? "Request Withdrawal" : undefined}
          actionHref={isEligible ? "/user/withdrawals/new" : undefined}
        />
      )}
    </div>
  )
}
