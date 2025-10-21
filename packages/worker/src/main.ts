import { MODELS } from "./models";
import { RETAILERS } from "./retailers";
import { getCliModelArg } from "./cli";
import { selectModel } from "./model_select";
import { runModel } from "./run";
import { saveWorkbook } from "./io";

(async function main() {
	const modelArg = getCliModelArg();
	if (!modelArg) {
		console.error(`Usage: node dist/main.js --model "<MODEL_NAME>"`);
		process.exit(1);
	}

	const target = selectModel(MODELS, modelArg);
	if (!target) {
		console.error(`[CONFIG error] model "${modelArg}" not found in models.ts`);
		process.exit(1);
	}

	let results;
	try {
		results = await runModel(target, RETAILERS);
	} catch (err: any) {
		console.error(`[RUN error] ${err?.message || err}`);
		process.exit(1);
	}

	saveWorkbook(results);
})();
