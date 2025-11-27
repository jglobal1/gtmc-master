"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function AdminSettingsPage() {
  const [addUserEmail, setAddUserEmail] = useState("")
  const [deleteUserEmail, setDeleteUserEmail] = useState("")
  const [maxSharePurchase, setMaxSharePurchase] = useState("")
  const [noOfGuarantors, setNoOfGuarantors] = useState("")

  const handleAddUser = () => {
    console.log("Add user:", addUserEmail)
    setAddUserEmail("")
  }

  const handleDeleteUser = () => {
    console.log("Delete user:", deleteUserEmail)
    setDeleteUserEmail("")
  }

  const handleSaveFinancialSettings = () => {
    console.log("Save settings:", { maxSharePurchase, noOfGuarantors })
  }

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Settings</h2>
      </div>

      {/* User Management Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">User management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Add New User */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">Add new user</label>
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder="email/pf pin"
                  value={addUserEmail}
                  onChange={(e) => setAddUserEmail(e.target.value)}
                  className="w-full"
                />
                <Button
                  onClick={handleAddUser}
                  className=" bg-green-600 hover:bg-green-700 text-white font-medium py-2"
                >
                  Add user
                </Button>
              </div>
            </div>

            {/* Delete Existing User */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">Delete existing user</label>
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder="email/pf pin"
                  value={deleteUserEmail}
                  onChange={(e) => setDeleteUserEmail(e.target.value)}
                  className="w-full"
                />
                <Button
                  onClick={handleDeleteUser}
                  className=" bg-red-500 hover:bg-red-600 text-white font-medium py-2"
                >
                  Delete User
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Settings Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Financial Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Maximum share purchase</label>
                <Input
                  type="text"
                  placeholder="email/pf pin"
                  value={maxSharePurchase}
                  onChange={(e) => setMaxSharePurchase(e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">No of guarantors</label>
                <Input
                  type="text"
                  placeholder="email/pf pin"
                  value={noOfGuarantors}
                  onChange={(e) => setNoOfGuarantors(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
            <Button
              onClick={handleSaveFinancialSettings}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 mt-4"
            >
              Save
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Loan Policy Settings Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Loan Policy settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Loan processing fee</label>
                <Input
                  type="text"
                  placeholder="Enter percentage"
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Interest rate</label>
                <Input
                  type="text"
                  placeholder="Enter percentage"
                  className="w-full"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Maximum loan duration</label>
              <Input
                type="text"
                placeholder="Enter duration in months"
                className="w-full"
              />
            </div>
            <Button
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 mt-4"
            >
              Save
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
