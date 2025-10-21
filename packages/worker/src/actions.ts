import { Page } from "playwright";
import { ActionRule } from "@price-intel/shared";

export async function runActions(
	page: Page,
	actions: ActionRule[] = [],
	contextLabel: string
) {
	for (const action of actions) {
		try {
			if (action.type === "wait") {``
				const timeout = action.timeoutMs ?? 5000;
				await page.waitForSelector(action.sel, { timeout });
				console.info(
					`[ACTION ok] [${contextLabel}] wait(${action.sel}) <= ${timeout}ms`
				);
			} else if (action.type === "click") {
				if (action.textContains) {
					const locator = page
						.locator(action.sel, { hasText: action.textContains })
						.first();
					const count = await locator.count();
					if (count === 0) {
						console.warn(
							`[ACTION miss] [${contextLabel}] click(${action.sel}) with text "${action.textContains}" not found`
						);
					} else {
						await locator.click();
						console.info(
							`[ACTION ok] [${contextLabel}] click(${action.sel}) with "${action.textContains}"`
						);
					}
				} else {
					await page.click(action.sel);
					console.info(`[ACTION ok] [${contextLabel}] click(${action.sel})`);
				}
			} else {
				console.warn(
					`[ACTION warn] [${contextLabel}] Unknown action type: ${
						(action as any).type
					}`
				);
			}
		} catch (err: any) {
			console.error(
				`[ACTION error] [${contextLabel}] ${action.type}(${
					(action as any).sel
				}) -> ${err?.message || err}`
			);
		}
	}
}
