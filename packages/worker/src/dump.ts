// src/dump.ts
import fs from "fs";
import path from "path";
import { Page } from "playwright";

function safe(s: string) {
  return s.replace(/[^a-z0-9._-]+/gi, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

export async function dumpPageSnapshots(page: Page, url: string, phase: string) {
  const dir = path.join(process.cwd(), "debug");
  try { fs.mkdirSync(dir, { recursive: true }); } catch {}

  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  let host = "unknown", pathPart = "";
  try {
    const u = new URL(url);
    host = u.hostname;
    pathPart = safe(u.pathname || "/");
  } catch {
    // keep defaults
  }
  const base = `${ts}--${safe(host)}${pathPart ? `--${pathPart}` : ""}--${safe(phase)}`;

  // 1) HTML snapshot (what Playwright selectors see)
  try {
    const html = await page.content();
    const htmlFile = path.join(dir, `${base}.html`);
    fs.writeFileSync(htmlFile, html, "utf8");
    console.info(`[DUMP ok] HTML -> ${path.join("debug", `${base}.html`)}`);
  } catch (e: any) {
    console.error(`[DUMP error] writing HTML: ${e?.message || e}`);
  }

  // 2) Live body text (handy for regex sanity checks)
  try {
    const bodyText = await page.evaluate(() => document.body.innerText);
    const txtFile = path.join(dir, `${base}.txt`);
    fs.writeFileSync(txtFile, bodyText ?? "", "utf8");
    console.info(`[DUMP ok] TEXT -> ${path.join("debug", `${base}.txt`)}`);
  } catch (e: any) {
    console.error(`[DUMP error] writing TEXT: ${e?.message || e}`);
  }
}
