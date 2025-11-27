"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type MarketplaceCardProps = {
  title: string
  price: number | string
  description?: string
  image?: string
}

export default function MarketplaceCard({
  title,
  price,
  description,
  image = "/placeholder.jpg",
}: MarketplaceCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="pt-0 pb-6">
        <div className="rounded-lg overflow-hidden border border-border bg-muted">
          <img
            src={image}
            alt={title}
            className="w-full h-44 object-cover"
            loading="lazy"
          />
        </div>

        <div className="mt-4">
          <h3 className="font-semibold text-foreground text-base">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">₦{Number(price).toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-3 mb-4">{description}</p>

          {/* The design shows a subtle bordered pill-like area with 'Interested' — use an outline button to match */}
          <Button variant="outline" size="sm" className="w-full rounded-md">
            Interested
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
