export * from "./api";


export type ActionRule =
	| { type: "click"; sel: string; textContains?: string }
	| { type: "wait"; sel: string; timeoutMs?: number };

export type SelectorRule = {
	sel: string; // CSS selector
	attr?: string; // 'text' (default) | 'content' | 'href' | 'data-...'
	regex?: RegExp; // optional extraction regex
};

export type Retailer = {
	name: string;
	baseUrl: string; // map by hostname (equals or endsWith)
	actions?: ActionRule[]; // cookie clicks, waits, etc.
	selectors: {
		price: SelectorRule[]; // ordered fallbacks
	};
};

export type ProductModel = {
	model: string; // e.g., 'QHCT12N-708F'
	company: string; // e.g., 'Carrier'
	urls: string[]; // product page URLs for this model
};

export type ScrapeResult = {
	retailer: string | null;
	extractedPrice: string | null;
	success: boolean;
	note: string;
	url: string;
};
