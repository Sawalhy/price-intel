// Minimal types the Model screen needs
export type Id = string | number;

export type ActionRule =
	| { type: "click"; sel: string; textContains?: string }
	| { type: "wait"; sel: string; timeoutMs?: number };

export type SelectorRule = {
	sel: string; // CSS selector
	attr?: string; // 'text' (default) | 'content' | 'href' | 'data-...'
	regex?: RegExp; // optional extraction regex
};

export interface ModelListItem {
  id: Id;
  model: string;
  company: string;
  urls: string[];
}

export interface RetailerListItem {
  id: Id;
  name: string;
  baseUrl: string;
  actions?: ActionRule[];
  selectors: {
    price: SelectorRule[];
  };
}

export interface LatestPriceRow {
  retailerId: Id;
  retailer: string;
  priceText: string | null;
  priceNumeric: number | null;
  currency: string | null;
  observedAt: string | null; // ISO or null if never seen
  note?: string;
}

export interface LatestModelPrices {
  modelId: Id;
  model: string;
  latestRunId: Id | null;
  latestRunAt: string | null;
  rows: LatestPriceRow[]; // one per retailer
}

export interface ScrapeResultsDisplay {
  modelId: Id;
  model: string;
  company: string;
  latestRunId: Id | null;
  latestRunAt: string | null;
  hasResults: boolean;
  rows: LatestPriceRow[];
}
