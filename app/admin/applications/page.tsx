"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function ApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  // Static demo data matching the Figma design
  const stats = {
    totalApplications: 50,
    pendingApplications: 20,
    approvedApplications: 25,
    rejectedApplications: 5,
  }

  const applications = [
    {
      id: 1,
      fullName: "John Doe",
      email: "john@example.com",
      phone: "123-456-7890",
      applicationDate: "2023-10-01",
      status: "pending",
    },
    {
      id: 2,
      fullName: "Jane Smith",
      email: "jane@example.com",
      phone: "098-765-4321",
      applicationDate: "2023-10-02",
      status: "pending",
    },
    {
      id: 3,
      fullName: "Alice Johnson",
      email: "alice@example.com",
      phone: "555-555-5555",
      applicationDate: "2023-10-03",
      status: "pending",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredApplications = applications.filter(
    (app) =>
      app.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300">
              <p className="text-sm text-blue-700 font-medium">Total Applications</p>
              <p className="text-2xl font-bold text-blue-900 mt-1">{stats.totalApplications}</p>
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

      {/* Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Full Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Email Address</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Phone Number</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Application Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.length > 0 ? (
                  filteredApplications.map((application) => (
                    <tr key={application.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 text-sm text-foreground font-medium">{application.fullName}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{application.email}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{application.phone}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{application.applicationDate}</td>
                      <td className="py-3 px-4 text-sm space-x-2 flex gap-2">
                        <Button
                          size="sm"
                          className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1"
                        >
                          View Details
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1"
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1"
                        >
                          Reject
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-muted-foreground">
                      No applications found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Footer Note */}
      <p className="text-xs text-muted-foreground">
        * On approval, login credentials will be generated and sent to the applicant's email automatically.
      </p>
    </div>
  )
}
