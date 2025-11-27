"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function UserSettingsPage() {
  const [oldPassword, setOldPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [saving, setSaving] = useState(false)

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    // Frontend-only demo: show a minimal success flow
    setTimeout(() => {
      setSaving(false)
      alert("Password updated (demo)")
      setOldPassword("")
      setNewPassword("")
      setConfirmPassword("")
    }, 700)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>🔒 Change Password</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm mb-4">It's recommended to change your default password immediately.</p>

          <form onSubmit={handleUpdate} className="space-y-4 max-w-xl">
            <div className="space-y-2">
              <Label htmlFor="old">Old Password</Label>
              <Input id="old" type="password" placeholder="" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="new">New Password</Label>
              <Input id="new" type="password" placeholder="" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm">Confirm New Password</Label>
              <Input id="confirm" type="password" placeholder="" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>

            <div>
              <Button type="submit" className="mt-2 bg-green-600 hover:bg-green-700 text-white" disabled={saving}>
                {saving ? "Updating..." : "Update Password"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
