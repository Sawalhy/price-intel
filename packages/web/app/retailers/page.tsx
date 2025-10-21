"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { getRetailers, createRetailer, updateRetailer, deleteRetailer } from "@/lib/api"
import type { RetailerListItem } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function RetailersPage() {
  const [retailers, setRetailers] = useState<RetailerListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingRetailer, setEditingRetailer] = useState<RetailerListItem | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    baseUrl: "",
    selectors: "",
  })

  useEffect(() => {
    loadRetailers()
  }, [])

  const loadRetailers = () => {
    setLoading(true)
    getRetailers()
      .then(setRetailers)
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const selectorsData = JSON.parse(formData.selectors)

      if (editingRetailer) {
        await updateRetailer(editingRetailer.id, {
          name: formData.name,
          baseUrl: formData.baseUrl,
          selectors: selectorsData,
        })
      } else {
        await createRetailer({
          name: formData.name,
          baseUrl: formData.baseUrl,
          selectors: selectorsData,
        })
      }
      setDialogOpen(false)
      setEditingRetailer(null)
      setFormData({ name: "", baseUrl: "", selectors: "" })
      loadRetailers()
    } catch (error) {
      console.error("Failed to save retailer:", error)
      alert("Invalid JSON in selectors field")
    }
  }

  const handleEdit = (retailer: RetailerListItem) => {
    setEditingRetailer(retailer)
    setFormData({
      name: retailer.name,
      baseUrl: retailer.baseUrl,
      selectors: JSON.stringify(retailer.selectors, null, 2),
    })
    setDialogOpen(true)
  }

  const handleDelete = async (id: string | number) => {
    if (!confirm("Are you sure you want to delete this retailer?")) return
    try {
      await deleteRetailer(id)
      loadRetailers()
    } catch (error) {
      console.error("Failed to delete retailer:", error)
    }
  }

  const handleDialogClose = () => {
    setDialogOpen(false)
    setEditingRetailer(null)
    setFormData({ name: "", baseUrl: "", selectors: "" })
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Retailers</h1>
          <p className="mt-2 text-muted-foreground">Configure retailers and their scraping rules</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleDialogClose()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Retailer
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>{editingRetailer ? "Edit Retailer" : "Add New Retailer"}</DialogTitle>
                <DialogDescription>Configure a retailer with scraping selectors</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Retailer Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Best Buy"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="baseUrl">Base URL</Label>
                  <Input
                    id="baseUrl"
                    value={formData.baseUrl}
                    onChange={(e) => setFormData({ ...formData, baseUrl: e.target.value })}
                    placeholder="https://www.bestbuy.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="selectors">Selectors (JSON)</Label>
                  <textarea
                    id="selectors"
                    value={formData.selectors}
                    onChange={(e) => setFormData({ ...formData, selectors: e.target.value })}
                    placeholder='{"price": [{"sel": ".price", "attr": "textContent"}]}'
                    className="font-mono min-h-[180px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={handleDialogClose}>
                  Cancel
                </Button>
                <Button type="submit">{editingRetailer ? "Update" : "Create"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Retailers</CardTitle>
          <CardDescription>
            {retailers.length} {retailers.length === 1 ? "retailer" : "retailers"} configured
          </CardDescription>
        </CardHeader>
        <CardContent>
          {retailers.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Base URL</TableHead>
                  <TableHead>Selectors</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {retailers.map((retailer) => (
                  <TableRow key={retailer.id}>
                    <TableCell className="font-medium">{retailer.name}</TableCell>
                    <TableCell>
                      <a
                        href={retailer.baseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-primary hover:underline"
                      >
                        {retailer.baseUrl}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{retailer.selectors.price.length} price selector(s)</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(retailer)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(retailer.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              No retailers configured yet. Click "Add Retailer" to get started.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
