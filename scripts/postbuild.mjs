import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const clientDir = join(process.cwd(), "dist", "client");
const shell = join(clientDir, "_shell.html");
const index = join(clientDir, "index.html");

if (!existsSync(shell)) {
  console.error("postbuild: missing dist/client/_shell.html — run vite build first");
  process.exit(1);
}

copyFileSync(shell, index);
console.log("postbuild: created dist/client/index.html for static hosting");
