import { FastifyInstance } from "fastify";
import { RetailerListItem } from "@price-intel/shared";
import { getRetailers, getRetailer, createRetailer, updateRetailer, deleteRetailer } from "../store";

export default async function retailersRoutes(app: FastifyInstance) {
	// GET /v1/retailers - List all retailers
	app.get(
		"/v1/retailers",
		{
			schema: {
				response: {
					200: {
						type: "array",
						items: {
							type: "object",
							properties: {
								id: { anyOf: [{ type: "string" }, { type: "number" }] },
								name: { type: "string" },
								baseUrl: { type: "string" },
								actions: {
									type: "array",
									items: {
										type: "object",
										properties: {
											type: { type: "string" },
											sel: { type: "string" },
											textContains: { type: "string" },
											timeoutMs: { type: "number" }
										}
									}
								},
								selectors: {
									type: "object",
									properties: {
										price: {
											type: "array",
											items: {
												type: "object",
												properties: {
													sel: { type: "string" },
													attr: { type: "string" },
													regex: { type: "string" }
												}
											}
										}
									}
								}
							},
							required: ["id", "name", "baseUrl", "selectors"]
						}
					}
				}
			}
		},
		async () => getRetailers()
	);

	// GET /v1/retailers/:id - Get single retailer
	app.get(
		"/v1/retailers/:id",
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
			const retailer = getRetailer(numeric);
			if (!retailer) {
				return reply.code(404).send({ message: "retailer not found" });
			}
			return retailer;
		}
	);

	// POST /v1/retailers - Create new retailer
	app.post(
		"/v1/retailers",
		{
			schema: {
				body: {
					type: "object",
					properties: {
						name: { type: "string" },
						baseUrl: { type: "string" },
						actions: {
							type: "array",
							items: {
								type: "object",
								properties: {
									type: { type: "string" },
									sel: { type: "string" },
									textContains: { type: "string" },
									timeoutMs: { type: "number" }
								}
							}
						},
						selectors: {
							type: "object",
							properties: {
								price: {
									type: "array",
									items: {
										type: "object",
										properties: {
											sel: { type: "string" },
											attr: { type: "string" },
											regex: { type: "string" }
										}
									}
								}
							}
						}
					},
					required: ["name", "baseUrl", "selectors"]
				}
			}
		},
		async (req, reply) => {
			const retailer = await createRetailer(req.body as Omit<RetailerListItem, "id">);
			return reply.code(201).send(retailer);
		}
	);

	// PUT /v1/retailers/:id - Update retailer
	app.put(
		"/v1/retailers/:id",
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
						name: { type: "string" },
						baseUrl: { type: "string" },
						actions: {
							type: "array",
							items: {
								type: "object",
								properties: {
									type: { type: "string" },
									sel: { type: "string" },
									textContains: { type: "string" },
									timeoutMs: { type: "number" }
								}
							}
						},
						selectors: {
							type: "object",
							properties: {
								price: {
									type: "array",
									items: {
										type: "object",
										properties: {
											sel: { type: "string" },
											attr: { type: "string" },
											regex: { type: "string" }
										}
									}
								}
							}
						}
					}
				}
			}
		},
		async (req, reply) => {
			const { id } = req.params as { id: string };
			const numeric = /^\d+$/.test(id) ? Number(id) : id;
			const retailer = await updateRetailer(numeric, req.body as Partial<Omit<RetailerListItem, "id">>);
			if (!retailer) {
				return reply.code(404).send({ message: "retailer not found" });
			}
			return retailer;
		}
	);

	// DELETE /v1/retailers/:id - Delete retailer
	app.delete(
		"/v1/retailers/:id",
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
			const success = await deleteRetailer(numeric);
			if (!success) {
				return reply.code(404).send({ message: "retailer not found" });
			}
			return reply.code(204).send();
		}
	);
}
