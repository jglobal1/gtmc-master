"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function BankForDepositPage() {
  const [reference] = useState(() => "ABC123XYZ")
  const [amount, setAmount] = useState("")
  const [bank, setBank] = useState("")
  const [date, setDate] = useState("")

  const handleCopy = async () => {
    await navigator.clipboard.writeText(reference)
    alert("Reference copied to clipboard")
  }

  const handleUpload = () => {
    alert("Upload receipt (not implemented in demo)")
  }

  // Demo history
  const history = [
    { amount: "₦5,000", bank: "GTBank", status: "Confirmed", date: "2023-10-01" },
    { amount: "₦3,000", bank: "UBA", status: "Pending", date: "2023-10-02" },
  ]

  return (
    <div className="p-8">
      <h1 className="text-lg font-semibold mb-4">Bank for Deposit</h1>

      <div className="mb-6">
        <div className="bg-emerald-600 text-white px-4 py-2 rounded-md inline-block">View Available Banks</div>
      </div>

      <div className="mb-6">
        <Label> Your Unique Reference Code</Label>
        <div className="flex items-center gap-2 mt-2">
          <Input readOnly value={reference} className="w-64" />
          <Button onClick={handleCopy} variant="outline">Copy to clipboard</Button>
        </div>
        <p className="text-sm text-muted-foreground mt-2">Deposits without this reference may be delayed</p>
      </div>

      <div className="mb-6 w-full max-w-md">
        <Label>Upload Proof of Payment</Label>
        <div className="mt-2 space-y-3">
          <Input placeholder="Amount Deposited" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <Input placeholder="Select Bank Transferred To" value={bank} onChange={(e) => setBank(e.target.value)} />
          <Input placeholder="Date of Transfer" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <input type="file" className="block" />
          <Button onClick={handleUpload}>Upload Receipt</Button>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="font-semibold mb-3">Deposit History Summary</h2>
        <div className="overflow-auto border rounded-md">
          <table className="min-w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-2 text-left">Amount</th>
                <th className="px-4 py-2 text-left">Bank</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2">{h.amount}</td>
                  <td className="px-4 py-2">{h.bank}</td>
                  <td className="px-4 py-2">{h.status}</td>
                  <td className="px-4 py-2">{h.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
