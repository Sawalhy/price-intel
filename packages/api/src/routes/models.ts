import { FastifyInstance } from "fastify";
import { ModelListItem } from "@price-intel/shared";
import { getModels, getModel, createModel, updateModel, deleteModel, getLatestModelPrices } from "../store";

export default async function modelsRoutes(app: FastifyInstance) {
	// GET /v1/models - List all models
	app.get(
		"/v1/models",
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
								urls: {
									type: "array",
									items: { type: "string" }
								}
							},
							required: ["id", "model", "company", "urls"],
						},
					},
				},
			},
		},
		async () => getModels()
	);

	// GET /v1/models/:id - Get single model
	app.get(
		"/v1/models/:id",
		{
			schema: {
				params: {
					type: "object",
					properties: {
						id: { anyOf: [{ type: "string" }, { type: "number" }] }
					},
					required: ["id"]
				}
			}
		},
		async (req, reply) => {
			const { id } = req.params as { id: string };
			const numeric = /^\d+$/.test(id) ? Number(id) : id;
			const model = getModel(numeric);
			if (!model) {
				return reply.code(404).send({ message: "model not found" });
			}
			return model;
		}
	);

	// POST /v1/models - Create new model
	app.post(
		"/v1/models",
		{
			schema: {
				body: {
					type: "object",
					properties: {
						model: { type: "string" },
						company: { type: "string" },
						urls: {
							type: "array",
							items: { type: "string" }
						}
					},
					required: ["model", "company", "urls"]
				}
			}
		},
		async (req, reply) => {
			const model = await createModel(req.body as Omit<ModelListItem, "id">);
			return reply.code(201).send(model);
		}
	);

	// PUT /v1/models/:id - Update model
	app.put(
		"/v1/models/:id",
		{
			schema: {
				params: {
					type: "object",
					properties: {
						id: { anyOf: [{ type: "string" }, { type: "number" }] }
					},
					required: ["id"]
				},
				body: {
					type: "object",
					properties: {
						model: { type: "string" },
						company: { type: "string" },
						urls: {
							type: "array",
							items: { type: "string" }
						}
					}
				}
			}
		},
		async (req, reply) => {
			const { id } = req.params as { id: string };
			const numeric = /^\d+$/.test(id) ? Number(id) : id;
			const model = await updateModel(numeric, req.body as Partial<Omit<ModelListItem, "id">>);
			if (!model) {
				return reply.code(404).send({ message: "model not found" });
			}
			return model;
		}
	);

	// DELETE /v1/models/:id - Delete model
	app.delete(
		"/v1/models/:id",
		{
			schema: {
				params: {
					type: "object",
					properties: {
						id: { anyOf: [{ type: "string" }, { type: "number" }] }
					},
					required: ["id"]
				}
			}
		},
		async (req, reply) => {
			const { id } = req.params as { id: string };
			const numeric = /^\d+$/.test(id) ? Number(id) : id;
			const success = await deleteModel(numeric);
			if (!success) {
				return reply.code(404).send({ message: "model not found" });
			}
			return reply.code(204).send();
		}
	);

	// GET /v1/models/:id/latest - Get latest scrape results for a model
	app.get(
		"/v1/models/:id/latest",
		{
			schema: {
				params: {
					type: "object",
					properties: {
						id: { anyOf: [{ type: "string" }, { type: "number" }] },
					},
					required: ["id"],
				},
				response: {
					200: {
						type: "object",
						properties: {
							modelId: { anyOf: [{ type: "string" }, { type: "number" }] },
							model: { type: "string" },
							latestRunId: {
								anyOf: [
									{ type: "string" },
									{ type: "number" },
									{ type: "null" },
								],
							},
							latestRunAt: { anyOf: [{ type: "string" }, { type: "null" }] },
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
							"latestRunId",
							"latestRunAt",
							"rows",
						],
					},
				},
			},
		},
		async (req, reply) => {
			const { id } = req.params as { id: string };
			const numeric = /^\d+$/.test(id) ? Number(id) : id;
			const payload = getLatestModelPrices(numeric);
			if (!payload)
				return reply
					.code(404)
					.send({ message: "model not found or no runs yet" });
			return payload;
		}
	);
}
