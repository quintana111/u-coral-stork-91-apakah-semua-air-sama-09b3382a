// Entry: one line in Indonesian — rain water, well water, and your tears differ in taste, story, and bill.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Tidak — air hujan, air sumur, dan air matamu beda rasa, beda cerita, dan beda tagihan.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveFromScriptDir(p: string): string {
  return resolve(scriptDir, p);
}

function isDirectoryPath(p: string): boolean {
  if (!existsSync(p)) return false;
  try {
    return statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function resolveOutputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) {
    return join(resolveFromScriptDir(outDir), "entry.txt");
  }

  const outPath = process.env.OUTPUT_PATH;
  if (outPath) {
    return resolveFromScriptDir(outPath);
  }

  const arg = process.argv[2];
  if (arg) {
    const p = resolveFromScriptDir(arg);
    const isDir = arg.endsWith(sep) || isDirectoryPath(p);
    return isDir ? join(p, "entry.txt") : p;
  }

  return "/output/entry.txt";
}

function main(): void {
  const out = resolveOutputPath();
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE, "utf8");
}

main();
