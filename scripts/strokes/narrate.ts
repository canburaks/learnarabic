/**
 * Prints the generated stroke narration for authored forms (dev tool).
 *   pnpm tsx scripts/strokes/narrate.ts [family|letterId:position ...]   (default: all)
 *   add --tr for Turkish
 */
import fs from "node:fs";
import path from "node:path";
import { getAllLetterStrokes } from "@/lib/content/strokes";
import { prepareStrokes } from "@/features/strokes/stroke-timeline";
import { narrateStrokes } from "@/features/strokes/use-stroke-text";

const args = process.argv.slice(2);
const lng = args.includes("--tr") ? "tr" : "en";
const wanted = args.filter((a) => !a.startsWith("--"));
const dict = JSON.parse(fs.readFileSync(path.resolve(`public/locales/${lng}/alphabet.json`), "utf8"));
const t = (key: string, options: Record<string, unknown> = {}) => {
  const raw = key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], dict);
  if (typeof raw !== "string") return `[${key}]`;
  return raw.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(options[k] ?? ""));
};
const families = new Map<string, string>();
for (const f of fs.readdirSync(path.resolve("src/content/strokes")))
  for (const key of Object.keys(JSON.parse(fs.readFileSync(path.resolve("src/content/strokes", f), "utf8"))))
    families.set(key, f.replace(".json", ""));

for (const [key, entry] of Object.entries(getAllLetterStrokes())) {
  if (wanted.length && !wanted.includes(key) && !wanted.includes(families.get(key) ?? "")) continue;
  console.log(`${key}  (${entry.source})`);
  narrateStrokes(prepareStrokes(entry.strokes), t).forEach((line, i) => console.log(`  ${i + 1}. ${line}`));
}
