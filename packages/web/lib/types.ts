export type Id = string | number

export interface ModelListItem {
  id: Id
  model: string
  company: string
  urls: string[]
}

export interface ActionRule {
  type: string
  sel: string
  textContains?: string
  timeoutMs?: number
}

export interface SelectorRule {
  sel: string
  attr?: string
  regex?: string
}

export interface RetailerListItem {
  id: Id
  name: string
  baseUrl: string
  actions?: ActionRule[]
  selectors: {
    price: SelectorRule[]
  }
}

export interface PriceRow {
  retailerId: Id
  retailer: string
  priceText: string | null
  priceNumeric: number | null
  currency: string | null
  observedAt: string | null
  note?: string | null
}

export interface LatestModelPrices {
  modelId: Id
  model: string
  latestRunId: Id | null
  latestRunAt: string | null
  rows: PriceRow[]
}

export interface ScrapeResultsDisplay {
  modelId: Id
  model: string
  company: string
  latestRunId: Id | null
  latestRunAt: string | null
  hasResults: boolean
  rows: PriceRow[]
}
