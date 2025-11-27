import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PiggyBank, TrendingUp, DollarSign, ArrowDownLeft } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      label: "New Contribution",
      href: "/user/contributions/new",
      icon: PiggyBank,
      color: "primary",
    },
    {
      label: "Apply for Loan",
      href: "/user/loans/apply",
      icon: DollarSign,
      color: "accent",
    },
    {
      label: "Invest",
      href: "/user/investments",
      icon: TrendingUp,
      color: "secondary",
    },
    {
      label: "Withdraw",
      href: "/user/withdrawals/new",
      icon: ArrowDownLeft,
      color: "primary",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {actions.map((action) => (
            <Link key={action.href} href={action.href}>
              <Button
                variant="outline"
                className="w-full h-auto flex flex-col items-center justify-center p-4 gap-2 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
              >
                <action.icon size={24} />
                <span className="text-xs font-medium text-center">{action.label}</span>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
