"use client"

import { AdminStatCard } from "@/components/admin/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, DollarSign, ShoppingCart, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
  // Static demo data matching the Figma design
  const stats = {
    totalRegisteredUsers: 1500,
    totalGtmcAccountValue: 45200000,
    totalLoanApplications: 35,
    loanDisbursed: 5300000,
    marketplaceItemsLive: 5,
    activeLoans: 20,
    totalDepositsThisMonth: 6750000,
    totalWithdrawalsThisMonth: 4230430,
    totalLoanRepaidThisMonth: 4230430,
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid - First Row (4 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminStatCard 
          title="Total Registered Users" 
          value={stats.totalRegisteredUsers} 
          icon={<Users size={20} />} 
          color="primary" 
        />
        <AdminStatCard
          title="Total GTMC Account Value"
          value={`₦${(stats.totalGtmcAccountValue / 1000000).toFixed(0)}M`}
          icon={<DollarSign size={20} />}
          color="primary"
        />
        <AdminStatCard
          title="Total Loan Applications"
          value={stats.totalLoanApplications}
          icon={<TrendingUp size={20} />}
          color="primary"
        />
      </div>

      {/* Stats Grid - Second Row (4 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminStatCard
          title="Loan Disbursed"
          value={`₦${(stats.loanDisbursed / 1000000).toFixed(1)}M`}
          icon={<DollarSign size={20} />}
          color="primary"
        />
        <AdminStatCard
          title="Marketplace Items Live"
          value={stats.marketplaceItemsLive}
          icon={<ShoppingCart size={20} />}
          color="primary"
        />
        <AdminStatCard
          title="Active Loans"
          value={stats.activeLoans}
          icon={<TrendingUp size={20} />}
          color="primary"
        />
      </div>

      {/* Stats Grid - Third Row (3 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AdminStatCard
          title="Total Deposits This Month"
          value={`₦${(stats.totalDepositsThisMonth / 1000000).toFixed(1)}M`}
          icon={<DollarSign size={20} />}
          color="primary"
        />
        <AdminStatCard
          title="Total Withdrawals This Month"
          value={`₦${(stats.totalWithdrawalsThisMonth / 1000000).toFixed(1)}M`}
          icon={<DollarSign size={20} />}
          color="primary"
        />
        <AdminStatCard
          title="Total Loan repaid This Month"
          value={`₦${(stats.totalLoanRepaidThisMonth / 1000000).toFixed(1)}M`}
          icon={<DollarSign size={20} />}
          color="primary"
        />
      </div>
    </div>
  )
}
