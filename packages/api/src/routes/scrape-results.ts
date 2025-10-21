import { FastifyInstance } from "fastify";
import { getModels, getLatestModelPrices, getAllLatestPrices } from "../store";

export default async function scrapeResultsRoutes(app: FastifyInstance) {
	// GET /v1/scrape-results - Get all models with their latest scrape results
	app.get(
		"/v1/scrape-results",
		{
			schema: {
				response: {
					200: {
						type: "array",
						items: {
							type: "object",
							properties: {
								modelId: { anyOf: [{ type: "string" }, { type: "number" }] },
								model: { type: "string" },
								company: { type: "string" },
								latestRunId: {
									anyOf: [
										{ type: "string" },
										{ type: "number" },
										{ type: "null" },
									],
								},
								latestRunAt: { anyOf: [{ type: "string" }, { type: "null" }] },
								hasResults: { type: "boolean" },
								rows: {
									type: "array",
									items: {
										type: "object",
										properties: {
											retailerId: {
												anyOf: [{ type: "string" }, { type: "number" }],
											},
											retailer: { type: "string" },
											priceText: {
												anyOf: [{ type: "string" }, { type: "null" }],
											},
											priceNumeric: {
												anyOf: [{ type: "number" }, { type: "null" }],
											},
											currency: { anyOf: [{ type: "string" }, { type: "null" }] },
											observedAt: {
												anyOf: [{ type: "string" }, { type: "null" }],
											},
											note: { anyOf: [{ type: "string" }, { type: "null" }] },
										},
										required: [
											"retailerId",
											"retailer",
											"priceText",
											"priceNumeric",
											"currency",
											"observedAt",
										],
									},
								},
							},
							required: [
								"modelId",
								"model",
								"company",
								"latestRunId",
								"latestRunAt",
								"hasResults",
								"rows",
							],
						},
					},
				},
			},
		},
		async () => getAllLatestPrices()
	);

	// GET /v1/scrape-results/models - Get just the model list for dropdown
	app.get(
		"/v1/scrape-results/models",
		{
			schema: {
				response: {
					200: {
						type: "array",
						items: {
							type: "object",
							properties: {
								id: { anyOf: [{ type: "string" }, { type: "number" }] },
								model: { type: "string" },
								company: { type: "string" },
								hasResults: { type: "boolean" }
							},
							required: ["id", "model", "company", "hasResults"],
						},
					},
				},
			},
		},
		async () => {
			const models = getModels();
			const allResults = getAllLatestPrices();
			const resultsMap = new Map(allResults.map(r => [r.modelId, r.hasResults]));
			
			return models.map(model => ({
				id: model.id,
				model: model.model,
				company: model.company,
				hasResults: resultsMap.get(model.id) || false
			}));
		}
	);
}
