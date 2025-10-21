"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { getModels, createModel, updateModel, deleteModel } from "@/lib/api"
import type { ModelListItem } from "@/lib/types"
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

export default function ModelsPage() {
  const [models, setModels] = useState<ModelListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingModel, setEditingModel] = useState<ModelListItem | null>(null)
  const [formData, setFormData] = useState({
    model: "",
    company: "",
    urls: "",
  })

  useEffect(() => {
    loadModels()
  }, [])

  const loadModels = () => {
    setLoading(true)
    getModels()
      .then(setModels)
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const urls = formData.urls.split("\n").filter((u) => u.trim())

    try {
      if (editingModel) {
        await updateModel(editingModel.id, {
          model: formData.model,
          company: formData.company,
          urls,
        })
      } else {
        await createModel({
          model: formData.model,
          company: formData.company,
          urls,
        })
      }
      setDialogOpen(false)
      setEditingModel(null)
      setFormData({ model: "", company: "", urls: "" })
      loadModels()
    } catch (error) {
      console.error("Failed to save model:", error)
    }
  }

  const handleEdit = (model: ModelListItem) => {
    setEditingModel(model)
    setFormData({
      model: model.model,
      company: model.company,
      urls: model.urls.join("\n"),
    })
    setDialogOpen(true)
  }

  const handleDelete = async (id: string | number) => {
    if (!confirm("Are you sure you want to delete this model?")) return
    try {
      await deleteModel(id)
      loadModels()
    } catch (error) {
      console.error("Failed to delete model:", error)
    }
  }

  const handleDialogClose = () => {
    setDialogOpen(false)
    setEditingModel(null)
    setFormData({ model: "", company: "", urls: "" })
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
          <h1 className="text-3xl font-bold tracking-tight">Product Models</h1>
          <p className="mt-2 text-muted-foreground">Manage the products you want to track across retailers</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleDialogClose()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Model
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>{editingModel ? "Edit Model" : "Add New Model"}</DialogTitle>
                <DialogDescription>Configure a product model to track prices across retailers</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="model">Model Name</Label>
                  <Input
                    id="model"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    placeholder="iPhone 15 Pro"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Apple"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="urls">Product URLs (one per line)</Label>
                  <textarea
                    id="urls"
                    value={formData.urls}
                    onChange={(e) => setFormData({ ...formData, urls: e.target.value })}
                    placeholder="https://example.com/product/1&#10;https://example.com/product/2"
                    className="min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={handleDialogClose}>
                  Cancel
                </Button>
                <Button type="submit">{editingModel ? "Update" : "Create"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Models</CardTitle>
          <CardDescription>
            {models.length} {models.length === 1 ? "model" : "models"} configured
          </CardDescription>
        </CardHeader>
        <CardContent>
          {models.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Model</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>URLs</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {models.map((model) => (
                  <TableRow key={model.id}>
                    <TableCell className="font-medium">{model.model}</TableCell>
                    <TableCell>{model.company}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {model.urls.map((url, idx) => (
                          <Badge key={idx} variant="secondary" className="gap-1">
                            <ExternalLink className="h-3 w-3" />
                            URL {idx + 1}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(model)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(model.id)}>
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
              No models configured yet. Click "Add Model" to get started.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
