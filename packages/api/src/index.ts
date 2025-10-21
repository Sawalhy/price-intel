import Fastify from "fastify";
import cors from "@fastify/cors";
import modelsRoutes from "./routes/models";
import retailersRoutes from "./routes/retailers";
import scrapeResultsRoutes from "./routes/scrape-results";
import { enableHotReload } from "./store";

async function main() {
	const app = Fastify({ logger: true });
	enableHotReload(); // comment out in prod if you don't want file watchers

	await app.register(cors, {
		origin: true, // tighten later to your web origin
		methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
	});

	app.get("/health", async () => ({ ok: true }));

	await app.register(modelsRoutes, { prefix: "/v1" });
	await app.register(retailersRoutes, { prefix: "/v1" });
	await app.register(scrapeResultsRoutes, { prefix: "/v1" });

	const port = Number(process.env.PORT || 3000);
	const host = process.env.HOST || "0.0.0.0";
	await app.listen({ port, host });
	console.log(`[api] listening on http://${host}:${port}`);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});
