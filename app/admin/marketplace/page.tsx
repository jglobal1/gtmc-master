"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, X } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"

export default function AdminMarketplacePage() {
  const [items, setItems] = useState<any[]>([])
  const [showDialog, setShowDialog] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    inventory_count: "",
    image_url: "",
  })
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const { data } = await supabase.from("marketplace_items").select("*").order("created_at", { ascending: false })

      setItems(data || [])
    } catch (error) {
      console.error("Error fetching items:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const supabaseTyped = supabase as any
      if (editingItem) {
        // Update existing item
        const { error } = await supabaseTyped
          .from("marketplace_items")
          .update({
            name: formData.name,
            description: formData.description,
            price: Number.parseFloat(formData.price),
            category: formData.category,
            inventory_count: Number.parseInt(formData.inventory_count),
            image_url: formData.image_url,
          })
          .eq("id", editingItem.id)

        if (error) throw error
      } else {
        // Add new item
        const { error } = await supabaseTyped.from("marketplace_items").insert({
          name: formData.name,
          description: formData.description,
          price: Number.parseFloat(formData.price),
          category: formData.category,
          inventory_count: Number.parseInt(formData.inventory_count),
          image_url: formData.image_url,
          status: "active",
        })

        if (error) throw error
      }

      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
        inventory_count: "",
        image_url: "",
      })
      setEditingItem(null)
      setShowDialog(false)
      fetchItems()
    } catch (error) {
      console.error("Error adding/updating item:", error)
    }
  }

  const openAddDialog = () => {
    setEditingItem(null)
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      inventory_count: "",
      image_url: "",
    })
    setShowDialog(true)
  }

  const openEditDialog = (item: any) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      inventory_count: item.inventory_count.toString(),
      image_url: item.image_url,
    })
    setShowDialog(true)
  }

  const closeDialog = () => {
    setShowDialog(false)
    setEditingItem(null)
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      inventory_count: "",
      image_url: "",
    })
  }

  const handleDelete = async (itemId: string) => {
    try {
      await supabase.from("marketplace_items").delete().eq("id", itemId)
      setItems(items.filter((item) => item.id !== itemId))
    } catch (error) {
      console.error("Error deleting item:", error)
    }
  }

  if (loading) {
    return <div className="animate-pulse">Loading...</div>
  }

  return (
    <div className="space-y-6">
      {/* Live Products Header with Add Product Button */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Live Products</h2>
        <Button 
          onClick={openAddDialog}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add product
        </Button>
      </div>

      {/* Add/Edit Product Modal Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingItem ? "Edit Product" : "Add New Product"}</DialogTitle>
            <DialogClose className="absolute right-4 top-4" onClick={closeDialog}>
              <X className="h-4 w-4" />
            </DialogClose>
          </DialogHeader>
          
          <form onSubmit={handleAddItem} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                placeholder="e.g. 2 Plots of Land at Gwawalada"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price (₦)</Label>
              <Input
                id="price"
                placeholder="e.g. 1500000"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                placeholder="e.g. Land, Chicken, Furniture"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Upload Image</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-md p-8 text-center">
                <Input
                  id="image"
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    // Handle file upload
                    const file = e.target.files?.[0]
                    if (file) {
                      console.log("File selected:", file.name)
                    }
                  }}
                />
                <label htmlFor="image" className="cursor-pointer">
                  <p className="text-gray-500">Click to upload image</p>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Brief details about the product"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>

            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-2">
              {editingItem ? "Update Product" : "Add Product"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Products Grid */}
      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              {/* Product Image */}
              <div className="w-full h-48 bg-gray-200 overflow-hidden">
                {item.image_url ? (
                  <img 
                    src={item.image_url} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                    No image
                  </div>
                )}
              </div>

              <CardContent className="pt-4">
                <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                <p className="text-sm text-foreground font-bold mb-3">₦{Number.parseFloat(item.price).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mb-4">{item.description}</p>
                
                <Button 
                  onClick={() => openEditDialog(item)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-300"
                  variant="outline"
                >
                  View/Edit
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-center py-6">No products yet. Add your first product!</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
