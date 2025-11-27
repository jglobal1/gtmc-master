"use client"

import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Sample data for Sources of Funds - each item is a separate bar
const sourcesOfFundsData = [
  { name: "Data", value: 3200000, color: "#3b82f6" },
  { name: "Member Contributions", value: 2500000, color: "#f97316" },
  { name: "Loan Interest", value: 1800000, color: "#16a34a" },
  { name: "Marketplace Revenue", value: 950000, color: "#8b5cf6" },
  { name: "Other", value: 500000, color: "#6b7280" },
]

// Sample data for Use of Funds - each item is a separate bar
const useOfFundsData = [
  { name: "Data", value: 3200000, color: "#0ea5e9" },
  { name: "Donations", value: 2000000, color: "#f97316" },
  { name: "Admin Fee Income", value: 1500000, color: "#16a34a" },
  { name: "Loan Interest", value: 1200000, color: "#8b5cf6" },
  { name: "Other", value: 700000, color: "#6b7280" },
]

export default function InvestmentsPage() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Society Funds</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">₦1,500,000</p>
              <p className="text-xs text-green-600">+2% from last month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Invested</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">₦1,200,000</p>
              <p className="text-xs text-green-600">+3% from last month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Available Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">₦300,000</p>
              <p className="text-xs text-red-600">-2% from last month</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sources of Funds Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Sources of Funds</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sourcesOfFundsData} margin={{ top: 10, right: 10, bottom: 40, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis 
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis hide />
                  <Tooltip
                    formatter={(value) => `₦${(value as number / 1000000).toFixed(2)}M`}
                    contentStyle={{
                      backgroundColor: "rgba(0, 0, 0, 0.8)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      borderRadius: "4px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {sourcesOfFundsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              {sourcesOfFundsData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-sm" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Use of Funds Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Use of Funds (Allocation)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={useOfFundsData} margin={{ top: 10, right: 10, bottom: 40, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis 
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis hide />
                  <Tooltip
                    formatter={(value) => `₦${(value as number / 1000000).toFixed(2)}M`}
                    contentStyle={{
                      backgroundColor: "rgba(0, 0, 0, 0.8)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      borderRadius: "4px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {useOfFundsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              {useOfFundsData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-sm" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
