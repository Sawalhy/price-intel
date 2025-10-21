import type { ModelListItem, RetailerListItem, ScrapeResultsDisplay, LatestModelPrices } from "./types"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

// Models API
export async function getModels(): Promise<ModelListItem[]> {
  const res = await fetch(`${API_BASE}/v1/models`)
  if (!res.ok) throw new Error("Failed to fetch models")
  return res.json()
}

export async function getModel(id: string | number): Promise<ModelListItem> {
  const res = await fetch(`${API_BASE}/v1/models/${id}`)
  if (!res.ok) throw new Error("Failed to fetch model")
  return res.json()
}

export async function createModel(data: Omit<ModelListItem, "id">): Promise<ModelListItem> {
  const res = await fetch(`${API_BASE}/v1/models`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Failed to create model")
  return res.json()
}

export async function updateModel(
  id: string | number,
  data: Partial<Omit<ModelListItem, "id">>,
): Promise<ModelListItem> {
  const res = await fetch(`${API_BASE}/v1/models/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Failed to update model")
  return res.json()
}

export async function deleteModel(id: string | number): Promise<void> {
  const res = await fetch(`${API_BASE}/v1/models/${id}`, {
    method: "DELETE",
  })
  if (!res.ok) throw new Error("Failed to delete model")
}

export async function getModelLatestPrices(id: string | number): Promise<LatestModelPrices> {
  const res = await fetch(`${API_BASE}/v1/models/${id}/latest`)
  if (!res.ok) throw new Error("Failed to fetch model prices")
  return res.json()
}

// Retailers API
export async function getRetailers(): Promise<RetailerListItem[]> {
  const res = await fetch(`${API_BASE}/v1/retailers`)
  if (!res.ok) throw new Error("Failed to fetch retailers")
  return res.json()
}

export async function getRetailer(id: string | number): Promise<RetailerListItem> {
  const res = await fetch(`${API_BASE}/v1/retailers/${id}`)
  if (!res.ok) throw new Error("Failed to fetch retailer")
  return res.json()
}

export async function createRetailer(data: Omit<RetailerListItem, "id">): Promise<RetailerListItem> {
  const res = await fetch(`${API_BASE}/v1/retailers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Failed to create retailer")
  return res.json()
}

export async function updateRetailer(
  id: string | number,
  data: Partial<Omit<RetailerListItem, "id">>,
): Promise<RetailerListItem> {
  const res = await fetch(`${API_BASE}/v1/retailers/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Failed to update retailer")
  return res.json()
}

export async function deleteRetailer(id: string | number): Promise<void> {
  const res = await fetch(`${API_BASE}/v1/retailers/${id}`, {
    method: "DELETE",
  })
  if (!res.ok) throw new Error("Failed to delete retailer")
}

// Scrape Results API
export async function getScrapeResults(): Promise<ScrapeResultsDisplay[]> {
  const res = await fetch(`${API_BASE}/v1/scrape-results`)
  if (!res.ok) throw new Error("Failed to fetch scrape results")
  return res.json()
}
