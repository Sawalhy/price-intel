import { Browser } from "playwright";
import { ProductModel, Retailer, ScrapeResult } from "@price-intel/shared";
import { findRetailerForUrl } from "./util";
import { openPage } from "./nav";
import { runActions } from "./actions";
import { extractBySelectors } from "./extract";
import { dumpPageSnapshots } from "./dump";

export async function scrapeOneUrl(
	browser: Browser,
	model: ProductModel,
	url: string,
	retailers: Retailer[]
): Promise<ScrapeResult> {
	const nowIso = new Date().toISOString();

	const retailer = findRetailerForUrl(url, retailers);
	if (!retailer) {
		console.error(`[MAP error] No retailer mapping for URL: ${url}`);
		return {
			url,
			retailer: null,
			extractedPrice: null,
			success: false,
			note: "no retailer mapping (hostname mismatch)",
		};
	}

	const open = await openPage(browser, url);
	if (!("page" in open) || !open.page) {
		return {
			url,
			retailer: retailer.name,
			extractedPrice: null,
			success: false,
			note: open.note,
		};
	}

	const page = open.page;
	try {
		// await dumpPageSnapshots(page, url, "pre-extract");

		await runActions(page, retailer.actions ?? [], `${retailer.name} | ${url}`);
		const { value, selectorUsed, attrUsed, note } = await extractBySelectors(
			page,
			retailer.selectors.price
		);

		if (value === null) {
			console.error(`[PRICE miss] ${retailer.name} | ${url} -> ${note}`);
			return {
				url,
				retailer: retailer.name,
				extractedPrice: null,
				success: false,
				note,
			};
		}

		console.info(`[PRICE ok] ${retailer.name} | ${url} -> "${value}"`);
		return {
			url,
			retailer: retailer.name,
			extractedPrice: value,
			success: true,
			note,
		};
	} catch (err: any) {
		console.error(
			`[SCRAPE error] ${retailer.name} | ${url} -> ${err?.message || err}`
		);
		return {
			url,
			retailer: retailer.name,
			extractedPrice: null,
			success: false,
			note: `exception during scrape: ${err?.message || err}`,
		};
	} finally {
		await page.close().catch(() => {});
	}
}
