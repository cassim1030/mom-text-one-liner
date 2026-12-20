// Mom Just Learned to Text (u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "HI HONEY MOM HERE. WHY AM I YELLING? DON'T TELL YOUR SISTER SHE'S MY FAVORITE. WAIT, WHY IS SHE IN THIS TEXT? LOVE, MOM";
const MAX_CHARS = 120;

function validate(text: string): number {
  const chars = [...text].length;
  const ok = text.trim().length > 0 && chars <= MAX_CHARS && !text.includes("\n");
  if (!ok) throw new Error(`gate failed: ${chars} chars`);
  return chars;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

function writeEntry(text: string): number {
  const chars = validate(text);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  return chars;
}

console.log(`entry.txt written: ${writeEntry(ENTRY)} chars`);
