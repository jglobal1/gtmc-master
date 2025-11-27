"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/user/empty-state"
import { PiggyBank, Download, Plus } from "lucide-react"
import Link from "next/link"

export default function ContributionsPage() {
  // Static demo data - no backend calls
  const stats = {
    totalContributions: 0,
    thisMonthContribution: 0,
    longTermContribution1: 0,
    longTermContribution2: 0,
  }

  const contributions: any[] = []

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Contribution Tracker</h1>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <PiggyBank className="h-4 w-4" />
                Total Contributions
              </p>
              <p className="text-2xl font-bold text-foreground">₦{stats.totalContributions.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-sm text-green-600 font-medium">This Month's Contribution</p>
              <p className="text-2xl font-bold text-foreground">₦{stats.thisMonthContribution.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Long-term Contribution</p>
              <p className="text-2xl font-bold text-foreground">₦{stats.longTermContribution1.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Long-term Contribution</p>
              <p className="text-2xl font-bold text-foreground">₦{stats.longTermContribution2.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Empty State */}
      <EmptyState
        icon={<PiggyBank size={40} className="text-muted-foreground" />}
        title="No contributions yet"
        description="Start contributing to the cooperative and build your savings"
        actionLabel="Add Contribution"
        actionHref="/user/contributions/new"
      />

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center pb-6">
        <Link href="/user/contributions/new">
          <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Make New Contribution
          </Button>
        </Link>
        <Button
          size="lg"
          variant="outline"
          className="border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white bg-transparent"
        >
          <Download className="mr-2 h-4 w-4" />
          Download Statement
        </Button>
      </div>
    </div>
  )
}
