/**
 * Package packages/chrome-extension into tmp/savepinner-chrome-extension.zip
 * ready for Chrome Web Store upload (excludes markdown docs).
 */

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXT_DIR = path.join(ROOT, "packages", "chrome-extension");
const OUT_DIR = path.join(ROOT, "tmp");
const OUT_ZIP = path.join(OUT_DIR, "savepinner-chrome-extension.zip");

const FILES = [
  "manifest.json",
  "popup.html",
  "popup.css",
  "popup.js",
  "pin-url.js",
  "icons",
];

for (const item of FILES) {
  const full = path.join(EXT_DIR, item);
  if (!existsSync(full)) {
    throw new Error(`Missing required extension asset: ${full}`);
  }
}

mkdirSync(OUT_DIR, { recursive: true });
if (existsSync(OUT_ZIP)) rmSync(OUT_ZIP, { force: true });

if (process.platform === "win32") {
  const paths = FILES.map((item) => `'${path.join(EXT_DIR, item).replace(/'/g, "''")}'`).join(", ");
  execFileSync(
    "powershell",
    [
      "-NoProfile",
      "-Command",
      `Compress-Archive -Path ${paths} -DestinationPath '${OUT_ZIP.replace(/'/g, "''")}' -Force`,
    ],
    { stdio: "inherit" },
  );
} else {
  execFileSync("zip", ["-r", OUT_ZIP, ...FILES], { cwd: EXT_DIR, stdio: "inherit" });
}

console.log(`Packaged Chrome extension -> ${OUT_ZIP}`);
