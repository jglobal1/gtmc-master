"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function AdminLoansPage() {
  const [searchTerm, setSearchTerm] = useState("")

  // Static demo data matching the Figma design
  const stats = {
    totalLoanApplications: 150,
    pendingApplications: 30,
    approvedApplications: 100,
    rejectedApplications: 20,
    totalAmountRequested: 500000000,
    totalAmountDisbursed: 400000000,
  }

  const loans = [
    {
      id: "pf/12631",
      loanType: "Emergency",
      duration: "12 Months",
      applicationDate: "2023-10-01",
      amount: 562000,
      status: "pending",
    },
    {
      id: "pf/12631",
      loanType: "Special",
      duration: "24 Months",
      applicationDate: "2023-10-02",
      amount: 120999,
      status: "pending",
    },
    {
      id: "pf/12631",
      loanType: "Regular",
      duration: "6 Months",
      applicationDate: "2023-10-03",
      amount: 765000,
      status: "pending",
    },
  ]

  const filteredLoans = loans.filter((loan) =>
    loan.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300">
              <p className="text-sm text-blue-700 font-medium">Total Loan Applications</p>
              <p className="text-2xl font-bold text-blue-900 mt-1">{stats.totalLoanApplications}</p>
            </div>
            <div className="bg-yellow-100 p-4 rounded-lg border border-yellow-300">
              <p className="text-sm text-yellow-700 font-medium">Pending Applications</p>
              <p className="text-2xl font-bold text-yellow-900 mt-1">{stats.pendingApplications}</p>
            </div>
            <div className="bg-green-100 p-4 rounded-lg border border-green-300">
              <p className="text-sm text-green-700 font-medium">Approved Applications</p>
              <p className="text-2xl font-bold text-green-900 mt-1">{stats.approvedApplications}</p>
            </div>
            <div className="bg-red-100 p-4 rounded-lg border border-red-300">
              <p className="text-sm text-red-700 font-medium">Rejected Applications</p>
              <p className="text-2xl font-bold text-red-900 mt-1">{stats.rejectedApplications}</p>
            </div>
            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300">
              <p className="text-sm text-blue-700 font-medium">Total Amount Requested</p>
              <p className="text-lg font-bold text-blue-900 mt-1">₦{(stats.totalAmountRequested / 1000000).toFixed(0)}M</p>
            </div>
            <div className="bg-yellow-100 p-4 rounded-lg border border-yellow-300">
              <p className="text-sm text-yellow-700 font-medium">Total Amount Disbursed</p>
              <p className="text-lg font-bold text-yellow-900 mt-1">₦{(stats.totalAmountDisbursed / 1000000).toFixed(0)}M</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Bar */}
      <div className="flex gap-4">
        <Input
          type="text"
          placeholder="Search by name or email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      {/* Loans Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Pf/pin</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Loan Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Loan Duration</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Application Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLoans.length > 0 ? (
                  filteredLoans.map((loan, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 text-sm text-foreground font-medium">{loan.id}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{loan.loanType}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{loan.duration}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{loan.applicationDate}</td>
                      <td className="py-3 px-4 text-sm text-foreground font-medium">₦{loan.amount.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm space-x-2 flex gap-2">
                        <Button
                          size="sm"
                          className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-2 py-1"
                        >
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700 text-white text-xs px-2 py-1"
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          className="bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1"
                        >
                          Reject
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-muted-foreground">
                      No loans found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
