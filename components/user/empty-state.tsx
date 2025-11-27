import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  title: string
  description: string
  icon?: React.ReactNode
  actionLabel?: string
  actionHref?: string
}

export function EmptyState({ title, description, icon, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="py-12 text-center">
        {icon && <div className="mb-4 flex justify-center">{icon}</div>}
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground mb-6">{description}</p>
        {actionLabel && actionHref && (
          <Link href={actionHref}>
            <Button className="bg-green-600 hover:bg-green-700 text-white">{actionLabel}</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  )
}
