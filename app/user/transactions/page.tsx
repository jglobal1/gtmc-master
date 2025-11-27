"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/user/empty-state"
import { ArrowUpRight, ArrowDownLeft } from "lucide-react"

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const { data: user } = await supabase.auth.getUser()
        if (!user?.user) return

        const { data } = await supabase
          .from("transactions")
          .select("*")
          .eq("user_id", user.user.id)
          .order("created_at", { ascending: false })

        setTransactions(data || [])
      } catch (error) {
        console.error("Error fetching transactions:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()
  }, [])

  if (loading) {
    return <div className="animate-pulse">Loading...</div>
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
      case "transfer":
        return <ArrowDownLeft size={20} className="text-accent" />
      case "withdrawal":
      case "loan_repayment":
        return <ArrowUpRight size={20} className="text-destructive" />
      default:
        return <ArrowDownLeft size={20} className="text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
        <p className="text-muted-foreground mt-2">View all your financial transactions</p>
      </div>

      {transactions.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-muted rounded-lg">{getTransactionIcon(tx.transaction_type)}</div>
                    <div>
                      <p className="font-medium text-foreground capitalize">{tx.transaction_type.replace("_", " ")}</p>
                      <p className="text-xs text-muted-foreground">{tx.description || ""}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-bold ${
                        ["deposit", "transfer"].includes(tx.transaction_type) ? "text-accent" : "text-destructive"
                      }`}
                    >
                      {["deposit", "transfer"].includes(tx.transaction_type) ? "+" : "-"}₦
                      {Number.parseFloat(tx.amount).toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">{new Date(tx.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        <EmptyState title="No transactions yet" description="Your transaction history will appear here" />
      )}
    </div>
  )
}
