export function getCliModelArg(): string | null {
	const idx = process.argv.indexOf("--model");
	if (idx >= 0 && process.argv[idx + 1]) return process.argv[idx + 1];

	const m = process.argv.find((arg) => arg.startsWith("--model="));
	return m ? m.split("=")[1] : null;
}
