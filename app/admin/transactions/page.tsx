"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("")

  // Static demo data matching the Figma design
  const stats = {
    totalInflow: 1500000,
    totalOutflow: 1200000,
    netBalance: 300000,
    totalTransactions: 2000,
  }

  const transactions = [
    {
      id: "TX12345",
      memberName: "John Doe",
      dateTime: "2023-10-01 10:00 AM",
      type: "Deposit",
      amount: 100000,
      status: "Successful",
    },
    {
      id: "TX12346",
      memberName: "Jane Smith",
      dateTime: "2023-10-02 11:30 AM",
      type: "Withdrawal",
      amount: 50000,
      status: "Pending",
    },
    {
      id: "TX12347",
      memberName: "Alice Johnson",
      dateTime: "2023-10-03 2:15 PM",
      type: "Loan Disbursement",
      amount: 200000,
      status: "Successful",
    },
    {
      id: "TX12348",
      memberName: "Bob Brown",
      dateTime: "2023-10-04 3:00 PM",
      type: "Admin Fee",
      amount: 5000,
      status: "Successful",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Successful":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.memberName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || transaction.type === typeFilter
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-6">
      {/* Title and Summary Tag */}
      <div>
          
        <h2 className="text-2xl font-bold text-foreground">GTMC Transactions</h2>
        <CardTitle className="text-lg mt-7">Summary</CardTitle>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Inflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">₦{(stats.totalInflow / 1000000).toFixed(1)}M</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Outflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-red-600">₦{(stats.totalOutflow / 1000000).toFixed(1)}M</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Net Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-blue-600">₦{(stats.netBalance / 1000000).toFixed(1)}M</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">{stats.totalTransactions}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Section */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="text-sm font-medium text-foreground mb-1 block">
              Search by id or transaction ID or pf/pin
            </label>
            <Input
              type="text"
              placeholder="Search by id or transaction ID or pf/pin"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="w-full sm:w-48">
            <label className="text-sm font-medium text-foreground mb-1 block">Type</label>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Deposit">Deposit</SelectItem>
                <SelectItem value="Withdrawal">Withdrawal</SelectItem>
                <SelectItem value="Loan Disbursement">Loan Disbursement</SelectItem>
                <SelectItem value="Admin Fee">Admin Fee</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-48">
            <label className="text-sm font-medium text-foreground mb-1 block">Date</label>
            <Input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>

          <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6">
            Filter
          </Button>
        </div>
      </div>

      {/* Transactions Table */}
      <Card className="border-0 shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Transaction ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Member Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Date & Time</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Amount (₦)</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 text-sm text-foreground font-medium">{transaction.id}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{transaction.memberName}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{transaction.dateTime}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{transaction.type}</td>
                      <td className="py-3 px-4 text-sm text-foreground font-medium">₦{transaction.amount.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-muted-foreground">
                      No transactions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 justify-center py-4">
        <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6">
          Download/Export
        </Button>
        <Button className="bg-blue-400 hover:bg-blue-500 text-white px-6">
          View Member Wallet
        </Button>
        <Button className="bg-green-600 hover:bg-green-700 text-white px-6">
          Approve Withdrawal Request
        </Button>
        <Button className="bg-red-500 hover:bg-red-600 text-white px-6">
          Flag Suspicious Transaction
        </Button>
      </div>
    </div>
  )
}
