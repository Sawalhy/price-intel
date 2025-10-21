import { ProductModel } from "@price-intel/shared";

export function selectModel(
	models: ProductModel[],
	key: string
): ProductModel | null {
	const exact = models.find((m) => m.model === key);
	if (exact) return exact;
	const loose = models.find((m) =>
		m.model.toLowerCase().includes(key.toLowerCase())
	);
	return loose ?? null;
}
