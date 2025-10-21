import fs from "fs";
import path from "path";
import { ModelListItem, RetailerListItem, LatestModelPrices, ScrapeResultsDisplay, Id, ActionRule, SelectorRule } from "@price-intel/shared";

const DATA_DIR = path.join(__dirname, "..", "data");

function readJson<T>(file: string): T {
	const p = path.join(DATA_DIR, file);
	try {
		const buf = fs.readFileSync(p, "utf8");
		return JSON.parse(buf) as T;
	} catch (e: any) {
		console.error(`[store] Failed reading ${file}: ${e?.message || e}`);
		throw e;
	}
}

function writeJson<T>(file: string, data: T): void {
	const p = path.join(DATA_DIR, file);
	try {
		fs.writeFileSync(p, JSON.stringify(data, null, 2), "utf8");
	} catch (e: any) {
		console.error(`[store] Failed writing ${file}: ${e?.message || e}`);
		throw e;
	}
}

// Initialize data
let MODELS: ModelListItem[] = readJson<ModelListItem[]>("models.json");
let RETAILERS: RetailerListItem[] = readJson<RetailerListItem[]>("retailers.json");
let SNAPSHOTS: Record<string, LatestModelPrices> =
	readJson<Record<string, LatestModelPrices>>("snapshots.json");

// Models CRUD operations
export function getModels(): ModelListItem[] {
	return MODELS;
}

export function getModel(id: Id): ModelListItem | null {
	return MODELS.find(m => m.id === id) || null;
}

export async function createModel(data: Omit<ModelListItem, "id">): Promise<ModelListItem> {
	const newId = Math.max(...MODELS.map(m => Number(m.id)), 0) + 1;
	const newModel: ModelListItem = { ...data, id: newId };
	MODELS.push(newModel);
	writeJson("models.json", MODELS);
	return newModel;
}

export async function updateModel(id: Id, data: Partial<Omit<ModelListItem, "id">>): Promise<ModelListItem | null> {
	const index = MODELS.findIndex(m => m.id === id);
	if (index === -1) return null;
	
	MODELS[index] = { ...MODELS[index], ...data };
	writeJson("models.json", MODELS);
	return MODELS[index];
}

export async function deleteModel(id: Id): Promise<boolean> {
	const index = MODELS.findIndex(m => m.id === id);
	if (index === -1) return false;
	
	MODELS.splice(index, 1);
	writeJson("models.json", MODELS);
	return true;
}

// Retailers CRUD operations
export function getRetailers(): RetailerListItem[] {
	return RETAILERS;
}

export function getRetailer(id: Id): RetailerListItem | null {
	return RETAILERS.find(r => r.id === id) || null;
}

export async function createRetailer(data: Omit<RetailerListItem, "id">): Promise<RetailerListItem> {
	const newId = Math.max(...RETAILERS.map(r => Number(r.id)), 0) + 1;
	const newRetailer: RetailerListItem = { ...data, id: newId };
	RETAILERS.push(newRetailer);
	writeJson("retailers.json", RETAILERS);
	return newRetailer;
}

export async function updateRetailer(id: Id, data: Partial<Omit<RetailerListItem, "id">>): Promise<RetailerListItem | null> {
	const index = RETAILERS.findIndex(r => r.id === id);
	if (index === -1) return null;
	
	RETAILERS[index] = { ...RETAILERS[index], ...data };
	writeJson("retailers.json", RETAILERS);
	return RETAILERS[index];
}

export async function deleteRetailer(id: Id): Promise<boolean> {
	const index = RETAILERS.findIndex(r => r.id === id);
	if (index === -1) return false;
	
	RETAILERS.splice(index, 1);
	writeJson("retailers.json", RETAILERS);
	return true;
}

// Scrape results operations
export function getLatestModelPrices(modelId: Id): LatestModelPrices | null {
	const key = String(modelId);
	return SNAPSHOTS[key] ?? null;
}

export function getAllLatestPrices(): ScrapeResultsDisplay[] {
	return MODELS.map(model => {
		const snapshot = SNAPSHOTS[String(model.id)];
		return {
			modelId: model.id,
			model: model.model,
			company: model.company,
			latestRunId: snapshot?.latestRunId || null,
			latestRunAt: snapshot?.latestRunAt || null,
			hasResults: !!snapshot,
			rows: snapshot?.rows || []
		};
	});
}

// Optional: hot-reload on file change during dev (comment out if you don't want it)
export function enableHotReload() {
	for (const f of ["models.json", "retailers.json", "snapshots.json"]) {
		fs.watchFile(path.join(DATA_DIR, f), { interval: 1000 }, () => {
			try {
				MODELS = readJson<ModelListItem[]>("models.json");
				RETAILERS = readJson<RetailerListItem[]>("retailers.json");
				SNAPSHOTS = readJson<Record<string, LatestModelPrices>>("snapshots.json");
				console.info("[store] Reloaded JSON data");
			} catch (e) {
				// keep old data; error already logged
			}
		});
	}
}
