// src/io.ts
import fs from "fs";
import path from "path";
import * as XLSX from "xlsx";
import { ScrapeResult } from "@price-intel/shared";

export function saveWorkbook(rows: ScrapeResult[]): string {
	const outDir = path.join(process.cwd(), "out");
	if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

	const stamp = new Date().toISOString().replace(/[:.]/g, "-");
	const file = path.join(outDir, `prices-${stamp}.xlsx`);

	// 1) Choose the exact column order here:
	const ORDER: (keyof ScrapeResult)[] = [
		"success",
		"retailer",
		"extractedPrice",
		"note",
		"url",
	];

	// 2) Build the sheet using that order
	const ws = XLSX.utils.json_to_sheet(rows, { header: ORDER });

	const wb = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(wb, ws, "prices");
	XLSX.writeFile(wb, file);

	console.info(`[WRITE ok] ${file}`);
	return file;
}
