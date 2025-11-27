"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

interface Guarantor {
  id: string
  guarantor_user_id: string
  guarantor: {
    email: string
    first_name: string
    last_name: string
    phone: string
  }
  status: string
  approved_at: string
}

interface User {
  id: string
  email: string
  first_name: string
  last_name: string
}

export default function GuarantorsPage() {
  const supabase = createClient()
  const { toast } = useToast()
  const [guarantors, setGuarantors] = useState<Guarantor[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState("")
  const [reason, setReason] = useState("")
  const [amount, setAmount] = useState("")
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    loadGuarantors()
    loadUsers()
  }, [])

  const loadGuarantors = async () => {
    try {
      setLoading(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from("guarantors")
        .select(`
          id,
          guarantor_user_id,
          status,
          approved_at,
          guarantor:guarantor_user_id (
            email,
            first_name,
            last_name,
            phone
          )
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (error) throw error
      setGuarantors(data || [])
    } catch (error) {
      console.error("Error loading guarantors:", error)
      toast({
        title: "Error",
        description: "Failed to load guarantors",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const loadUsers = async () => {
    try {
      const { data, error } = await supabase.from("profiles").select("id, email, first_name, last_name").limit(100)

      if (error) throw error
      setUsers(data || [])
    } catch (error) {
      console.error("Error loading users:", error)
    }
  }

  const handleRequestGuarantor = async () => {
    if (!selectedUser) {
      toast({
        title: "Error",
        description: "Please select a user",
        variant: "destructive",
      })
      return
    }

    try {
      setSubmitting(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return

      const { error } = await supabase.from("guarantor_requests").insert({
        user_id: user.id,
        guarantor_user_id: selectedUser,
        reason: reason || null,
        amount_needed: amount ? Number.parseFloat(amount) : null,
      })

      if (error) throw error

      toast({
        title: "Success",
        description: "Guarantor request sent successfully",
      })

      setSelectedUser("")
      setReason("")
      setAmount("")
    } catch (error) {
      console.error("Error requesting guarantor:", error)
      toast({
        title: "Error",
        description: "Failed to send guarantor request",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleRevokeGuarantor = async (guarantorId: string) => {
    try {
      const { error } = await supabase.from("guarantors").update({ status: "revoked" }).eq("id", guarantorId)

      if (error) throw error

      toast({
        title: "Success",
        description: "Guarantor revoked successfully",
      })

      loadGuarantors()
    } catch (error) {
      console.error("Error revoking guarantor:", error)
      toast({
        title: "Error",
        description: "Failed to revoke guarantor",
        variant: "destructive",
      })
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-700">Active</Badge>
      case "pending_verification":
        return <Badge className="bg-yellow-100 text-yellow-700">Pending Verification</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-700">Rejected</Badge>
      case "revoked":
        return <Badge className="bg-gray-100 text-gray-700">Revoked</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const filteredUsers = users.filter(
    (user) =>
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      `${user.first_name} ${user.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Guarantors</h1>
        <p className="text-gray-600">Manage your guarantors and requests</p>
      </div>

      {/* My Guarantors Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">My Guarantors</h2>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : guarantors.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No guarantors yet. Request one below.</div>
        ) : (
          <div className="overflow-x-auto border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>FULL NAME</TableHead>
                  <TableHead>PHONE/EMAIL</TableHead>
                  <TableHead>DATE APPROVED</TableHead>
                  <TableHead>STATUS</TableHead>
                  <TableHead>ACTIONS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {guarantors.map((guarantor) => (
                  <TableRow key={guarantor.id}>
                    <TableCell className="font-medium">
                      {guarantor.guarantor?.first_name} {guarantor.guarantor?.last_name}
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      <div>{guarantor.guarantor?.email}</div>
                      <div>{guarantor.guarantor?.phone}</div>
                    </TableCell>
                    <TableCell>
                      {guarantor.approved_at
                        ? new Date(guarantor.approved_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                          })
                        : "N/A"}
                    </TableCell>
                    <TableCell>{getStatusBadge(guarantor.status)}</TableCell>
                    <TableCell>
                      {guarantor.status === "active" && (
                        <button
                          onClick={() => handleRevokeGuarantor(guarantor.id)}
                          className="text-red-500 hover:text-red-700 font-medium text-sm"
                        >
                          Revoke
                        </button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Request Guarantor Section */}
      <div className="border rounded-lg p-6 bg-gray-50">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Request Guarantor</h2>
        <div className="space-y-4">
          {/* Select User */}
          <div>
            <Label htmlFor="select-user">Select User</Label>
            <div className="relative mt-2">
              <Input
                placeholder="Search by pf/pin"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mb-2"
              />
              {searchQuery && (
                <div className="absolute top-12 left-0 right-0 bg-white border rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                  {filteredUsers.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => {
                        setSelectedUser(user.id)
                        setSearchQuery("")
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      <div className="font-medium">
                        {user.first_name} {user.last_name}
                      </div>
                      <div className="text-sm text-gray-600">{user.email}</div>
                    </button>
                  ))}
                </div>
              )}
              {selectedUser && (
                <div className="text-sm text-gray-700">Selected: {users.find((u) => u.id === selectedUser)?.email}</div>
              )}
            </div>
          </div>

          {/* Reason */}
          <div>
            <Label htmlFor="reason">Reason for Request (optional)</Label>
            <Textarea
              id="reason"
              placeholder="Enter reason for guarantor request"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="mt-2"
            />
          </div>

          {/* Amount */}
          <div>
            <Label htmlFor="amount">Amount Needing Guarantee (optional)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-2"
            />
          </div>

          {/* Submit Button */}
          <div>
            <Button
              onClick={handleRequestGuarantor}
              disabled={submitting}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              {submitting ? "Sending..." : "Send Request"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
