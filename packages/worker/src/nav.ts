// src/nav.ts
import { Browser, BrowserContext, Page } from "playwright";

export type OpenPageResult =
	| { page: Page; context: BrowserContext; note: string }
	| { page: null; context: null; note: string };

export async function openPage(
	browser: Browser,
	url: string
): Promise<OpenPageResult> {
	// Create a context with a “less botty” fingerprint
	const context = await browser.newContext({
		userAgent:
			"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
			"(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
		ignoreHTTPSErrors: true,
		locale: "en-US",
		viewport: { width: 1366, height: 768 },
		extraHTTPHeaders: {
			"accept-language": "en-US,en;q=0.9",
			"upgrade-insecure-requests": "1",
			// Optional: these can help on some sites
			"sec-ch-ua":
				'"Chromium";v="127", "Not-A.Brand";v="24", "Google Chrome";v="127"',
			"sec-ch-ua-platform": '"Windows"',
			"sec-ch-ua-mobile": "?0",
		},
	});

	const page = await context.newPage();
	try {
		await page.goto(url, { timeout: 45000, waitUntil: "domcontentloaded" });
		console.info(`[NAV ok] ${url}`);
		return { page, context, note: "navigated" };
	} catch (err: any) {
		console.error(`[NAV error] ${url} -> ${err?.message || err}`);
		await page.close().catch(() => {});
		await context.close().catch(() => {});
		return {
			page: null,
			context: null,
			note: `navigation failed: ${err?.message || err}`,
		};
	}
}
