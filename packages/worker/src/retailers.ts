import { Retailer } from "@price-intel/shared";

const PRICE_REGEX =
	/(?:\b(?:EGP|LE|ج(?:\.?م)?|جنيه)\b\s*([\d.,\u066B\u066C\u0660-\u0669]+)|([\d.,\u066B\u066C\u0660-\u0669]+)\s*\b(?:EGP|LE|ج(?:\.?م)?|جنيه)\b)/g;
// Replace with your real stores + selectors.
// Keep the most specific price selector first.
export const RETAILERS: Retailer[] = [
	{
		name: "Noon",
		baseUrl: "www.noon.com",
		selectors: {
			price: [
				{
					sel: 'span[class*="PriceOfferV2_priceNowText__"]',
					attr: "text",
				},
			],
		},
	},
	{
		name: "BTech",
		baseUrl: "www.btech.com",
		selectors: {
			price: [
				{
					sel: ".items-baseline > .text-medium.font-semibold",
					attr: "text",
				},
			],
		},
	},
	{
		name: "Amazon Egypt",
		baseUrl: "www.amazon.eg",
		selectors: {
			price: [
				{
					sel: ".a-price-whole",
					attr: "text",
				},
			],
		},
	},
];
