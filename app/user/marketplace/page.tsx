"use client"

import React from "react"
import MarketplaceCard from "@/components/user/marketplace-card"

const SAMPLE_ITEMS = new Array(6).fill(null).map((_, i) => ({
  id: i + 1,
  title: "Product Title",
  price: 100000,
  description: "Short description of the product.",
  image: "/placeholder.jpg",
}))

export default function MarketplacePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Live Products</h1>
        <p className="text-muted-foreground mt-2">Browse cooperative products and services</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SAMPLE_ITEMS.map((it) => (
          <MarketplaceCard
            key={it.id}
            title={it.title}
            price={it.price}
            description={it.description}
            image={it.image}
          />
        ))}
      </div>
    </div>
  )
}
