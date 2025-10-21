import { Page } from "playwright";
import { SelectorRule } from "@price-intel/shared";

async function readByRule(
	page: Page,
	rule: SelectorRule
): Promise<{ value: string | null; note: string }> {
	const attr = (rule.attr ?? "text").toLowerCase();
	try {
		const locator = page.locator(rule.sel).first();
		const count = await locator.count();
		if (count === 0)
			return { value: null, note: `selector not found: ${rule.sel}` };

		let raw: string | null = null;
		if (attr === "text") {
			raw = (await locator.textContent())?.trim() ?? null;
			if (!raw)
				return { value: null, note: `empty text for selector: ${rule.sel}` };
		} else {
			const val = await locator.getAttribute(attr);
			raw = val?.trim() ?? null;
			if (!raw)
				return {
					value: null,
					note: `missing attr "${attr}" for selector: ${rule.sel}`,
				};
		}

		if (rule.regex) {
			const m = raw.match(rule.regex);
			if (!m)
				return {
					value: null,
					note: `regex ${rule.regex} did not match extracted "${raw}"`,
				};
			return { value: m[0], note: `matched regex; raw="${raw}"` };
		}
		return { value: raw, note: "" }; // If no regex, return full raw value
	} catch (err: any) {
		return {
			value: null,
			note: `exception for selector ${rule.sel}: ${err?.message || err}`,
		};
	}
}

export async function extractBySelectors(
	page: Page,
	rules: SelectorRule[]
): Promise<{
	value: string | null;
	selectorUsed: string | null;
	attrUsed: string | null;
	note: string;
}> {
	for (const rule of rules) {
		const { value, note } = await readByRule(page, rule);
		if (value !== null) {
			console.info(
				`[EXTRACT ok] ${rule.sel} (${rule.attr ?? "text"}) -> "${value}"`
			);
			return {
				value,
				selectorUsed: rule.sel,
				attrUsed: rule.attr ?? "text",
				note,
			};
		} else {
			console.warn(
				`[EXTRACT miss] ${rule.sel} (${rule.attr ?? "text"}) -> ${note}`
			);
		}
	}
	return {
		value: null,
		selectorUsed: null,
		attrUsed: null,
		note: "all selector rules failed",
	};
}
