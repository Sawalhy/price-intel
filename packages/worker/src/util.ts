import { Retailer } from "@price-intel/shared";

export function findRetailerForUrl(
	urlStr: string,
	retailers: Retailer[]
): Retailer | null {
	try {
		const u = new URL(urlStr);
		const host = u.hostname.toLowerCase();
		console.log(`Mapping URL host: ${host}`);
		for (const r of retailers) {
			const base = r.baseUrl.toLowerCase();
			if (host === base || host.endsWith(`.${base}`)) return r;
		}
		return null;
	} catch (err: any) {
		console.error(
			`[URL error] Invalid URL "${urlStr}" -> ${err?.message || err}`
		);
		return null;
	}
}
