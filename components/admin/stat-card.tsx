import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AdminStatCardProps {
  title: string
  value: string | number
  change?: string
  icon?: React.ReactNode
  color?: "primary" | "accent" | "secondary" | "destructive"
}

export function AdminStatCard({ title, value, change, icon, color = "primary" }: AdminStatCardProps) {
  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    secondary: "bg-secondary/10 text-secondary",
    destructive: "bg-destructive/10 text-destructive",
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          {icon && <div className={`p-2 rounded-lg ${colorClasses[color]}`}>{icon}</div>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {change && <p className="text-xs text-accent mt-1">{change}</p>}
      </CardContent>
    </Card>
  )
}
