"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ApplyLoanPage() {
  const [loanType, setLoanType] = useState("")
  const [repaymentPeriod, setRepaymentPeriod] = useState("")
  const [installments, setInstallments] = useState("")
  const [guarantor1, setGuarantor1] = useState("")
  const [guarantor2, setGuarantor2] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const { data: user } = await supabase.auth.getUser()
      if (!user?.user) throw new Error("Not authenticated")

      // You'll need to update your database schema to include guarantor fields
      const { error: insertError } = await supabase.from("loans").insert({
        user_id: user.user.id,
        loan_type: loanType,
        duration_months: Number.parseInt(repaymentPeriod),
        installments: Number.parseInt(installments),
        guarantor_1: guarantor1,
        guarantor_2: guarantor2,
        interest_rate: 5.0,
        status: "pending",
      })

      if (insertError) throw insertError

      router.push("/user/loans")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Apply for Loan</h1>
        <p className="text-muted-foreground mt-2">Fill out the form to apply for a loan</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Loan Application</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="loan-type">Loan Type</Label>
              <Select value={loanType} onValueChange={setLoanType} disabled={isLoading}>
                <SelectTrigger id="loan-type" className="w-full">
                  <SelectValue placeholder="Loan type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="personal">Personal Loan</SelectItem>
                  <SelectItem value="business">Business Loan</SelectItem>
                  <SelectItem value="emergency">Emergency Loan</SelectItem>
                  <SelectItem value="education">Education Loan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="repayment-period">Proposed period of repayment</Label>
              <Select value={repaymentPeriod} onValueChange={setRepaymentPeriod} disabled={isLoading}>
                <SelectTrigger id="repayment-period" className="w-full">
                  <SelectValue placeholder="How many months ?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Months</SelectItem>
                  <SelectItem value="2">2 Months</SelectItem>
                  <SelectItem value="3">3 Months</SelectItem>
                  <SelectItem value="4">4 Months</SelectItem>
                  <SelectItem value="5">5 Months</SelectItem>
                  <SelectItem value="6">6 Months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="installments">Proposed no of installment</Label>
              <Select value={installments} onValueChange={setInstallments} disabled={isLoading}>
                <SelectTrigger id="installments" className="w-full">
                  <SelectValue placeholder="How many installment ?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Installment</SelectItem>
                  <SelectItem value="2">2 Installments</SelectItem>
                  <SelectItem value="3">3 Installments</SelectItem>
                  <SelectItem value="4">4 Installments</SelectItem>
                  <SelectItem value="5">5 Installments</SelectItem>
                  <SelectItem value="6">6 Installments</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="guarantor1">Guarantor 1</Label>
              <Input
                id="guarantor1"
                type="text"
                placeholder="PF No"
                value={guarantor1}
                onChange={(e) => setGuarantor1(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="guarantor2">Guarantor 2</Label>
              <Input
                id="guarantor2"
                type="text"
                placeholder="PF No"
                value={guarantor2}
                onChange={(e) => setGuarantor2(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            {error && <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

            <Button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800" disabled={isLoading} size="lg">
              {isLoading ? "Submitting..." : "Submit Application"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
