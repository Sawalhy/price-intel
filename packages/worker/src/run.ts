import { chromium } from "playwright";
import { ProductModel, Retailer, ScrapeResult } from "@price-intel/shared";
import { scrapeOneUrl } from "./scrape_url";

export async function runModel(
	model: ProductModel,
	retailers: Retailer[]
): Promise<ScrapeResult[]> {
	console.info(
		`[RUN] model="${model.model}" company="${model.company}" urls=${
			model.urls?.length ?? 0
		}`
	);

	if (!model.urls || model.urls.length === 0) {
		throw new Error(`model "${model.model}" has no URLs`);
	}

	const browser = await chromium.launch({ headless: true });
	const results: ScrapeResult[] = [];

	try {
		for (const url of model.urls) {
			const result = await scrapeOneUrl(browser, model, url, retailers);
			results.push(result);
		}
	} finally {
		await browser.close().catch(() => {});
	}

	return results;
}
