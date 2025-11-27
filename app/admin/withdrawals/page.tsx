"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Clock, Calendar } from "lucide-react"

export default function AdminWithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchWithdrawals()
  }, [])

  const fetchWithdrawals = async () => {
    try {
      const { data } = await supabase
        .from("withdrawals")
        .select("*, profiles(first_name, last_name, email)")
        .order("requested_at", { ascending: false })

      setWithdrawals(data || [])
    } catch (error) {
      console.error("Error fetching withdrawals:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateWithdrawalStatus = async (withdrawalId: string, newStatus: string) => {
    try {
      const supabaseTyped = supabase as any
      if (newStatus === "approved") {
        await supabaseTyped
          .from("withdrawals")
          .update({
            status: newStatus,
            processed_at: new Date().toISOString(),
          })
          .eq("id", withdrawalId)
      } else {
        await supabaseTyped
          .from("withdrawals")
          .update({ status: newStatus })
          .eq("id", withdrawalId)
      }

      fetchWithdrawals()
    } catch (error) {
      console.error("Error updating withdrawal:", error)
    }
  }

  if (loading) {
    return <div className="animate-pulse">Loading...</div>
  }

  const stats = {
    totalApproved: withdrawals.filter((w) => w.status === "approved").length,
    totalRejected: withdrawals.filter((w) => w.status === "rejected").length,
    totalPending: withdrawals.filter((w) => w.status === "pending").length,
    todayRequests: withdrawals.filter((w) => {
      const today = new Date().toDateString()
      return new Date(w.requested_at).toDateString() === today
    }).length,
  }

  return (
    <div className="space-y-6">
      {/* Title and Summary Tag */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Withdrawals</h2>
        <CardTitle className="text-lg mt-7">Summary</CardTitle>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 flex flex-row items-start justify-between">
            <CardTitle className="text-sm font-medium text-foreground">Approved</CardTitle>
            <CheckCircle className="w-5 h-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">₦{(stats.totalApproved * 100000 / 1000000).toFixed(1)}M</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 flex flex-row items-start justify-between">
            <CardTitle className="text-sm font-medium text-foreground">Declined</CardTitle>
            <XCircle className="w-5 h-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-red-600">₦{(stats.totalRejected * 100000 / 1000000).toFixed(1)}M</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 flex flex-row items-start justify-between">
            <CardTitle className="text-sm font-medium text-foreground">Pending Withdrawals</CardTitle>
            <Clock className="w-5 h-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-blue-600">₦{(stats.totalPending * 100000 / 1000000).toFixed(1)}M</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 flex flex-row items-start justify-between">
            <CardTitle className="text-sm font-medium text-foreground">Today's Request</CardTitle>
            <Calendar className="w-5 h-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">{stats.todayRequests}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="text-sm font-medium text-foreground mb-1 block">Search</label>
            <input
              type="text"
              placeholder="Search by or transaction ID or pf/pin"
              className="w-full px-3 py-2 border border-border rounded-md text-sm"
            />
          </div>

          <div className="w-full sm:w-48">
            <label className="text-sm font-medium text-foreground mb-1 block">Type</label>
            <select className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background">
              <option>All</option>
            </select>
          </div>

          <div className="w-full sm:w-48">
            <label className="text-sm font-medium text-foreground mb-1 block">Date</label>
            <input
              type="date"
              className="w-full px-3 py-2 border border-border rounded-md text-sm"
            />
          </div>

          <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6">
            Filter
          </Button>
        </div>
      </div>

      {/* Withdrawals Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Withdrawals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100 border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Member Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Date & Time</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Details</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Amount (₦)</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {withdrawals.length > 0 ? (
                  withdrawals.map((withdrawal) => (
                    <tr key={withdrawal.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 text-sm font-medium text-foreground">
                        {withdrawal.profiles?.first_name} {withdrawal.profiles?.last_name}
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground">
                        {new Date(withdrawal.requested_at).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground">{withdrawal.id.slice(0, 8)}</td>
                      <td className="py-3 px-4 text-sm font-medium text-foreground">
                        ₦{Number.parseFloat(withdrawal.amount).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            withdrawal.status === "approved"
                              ? "bg-green-100 text-green-800"
                              : withdrawal.status === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                          }`}
                        >
                          {withdrawal.status.charAt(0).toUpperCase() + withdrawal.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm space-x-2 flex gap-2">
                        {withdrawal.status === "pending" && (
                          <>
                            <Button 
                              size="sm" 
                              className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1"
                              onClick={() => updateWithdrawalStatus(withdrawal.id, "approved")}
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1"
                              onClick={() => updateWithdrawalStatus(withdrawal.id, "rejected")}
                            >
                              Decline
                            </Button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-muted-foreground">
                      No withdrawals found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-center">
        <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6">
          Download/Export
        </Button>
      </div>
    </div>
  )
}
