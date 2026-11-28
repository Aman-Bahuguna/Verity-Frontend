import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

const [tool, ...toolArgs] = process.argv.slice(2);
if (!tool) {
  console.error("Usage: node scripts/run-tool.js <vite|oxlint> [...args]");
  process.exit(1);
}

function resolveModernNodeBinDir() {
  const major = Number.parseInt(process.versions.node.split(".")[0], 10);
  if (major >= 20) return null;

  const nvmVersionsDir = path.join(os.homedir(), ".nvm", "versions", "node");
  if (fs.existsSync(nvmVersionsDir)) {
    const candidates = fs
      .readdirSync(nvmVersionsDir)
      .filter((dir) => /^v(2[0-9]|[3-9][0-9])\./.test(dir))
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

    for (const versionDir of candidates) {
      const binDir = path.join(nvmVersionsDir, versionDir, "bin");
      if (fs.existsSync(path.join(binDir, "node"))) {
        return { binDir, version: versionDir };
      }
    }
  }

  for (const brewBin of ["/opt/homebrew/opt/node@22/bin", "/opt/homebrew/bin"]) {
    if (fs.existsSync(path.join(brewBin, "node"))) {
      return { binDir: brewBin, version: "homebrew" };
    }
  }
  return undefined;
}

const fallback = resolveModernNodeBinDir();
if (fallback === undefined) {
  console.error(
    `\n[Verity] Node.js >= 20.19 is required for Vite 8 (current shell: ${process.version}).\n` +
      `Run: nvm use 22\n`
  );
  process.exit(1);
}

const env = { ...process.env };
let nodeBinary = process.execPath;

if (fallback) {
  nodeBinary = path.join(fallback.binDir, "node");
  env.PATH = `${fallback.binDir}${path.delimiter}${env.PATH || ""}`;
  console.log(`[Verity] Shell had Node ${process.version}; automatically switched to ${fallback.version}.`);
}

const entryMap = {
  vite: path.resolve(currentDir, "../node_modules/vite/bin/vite.js"),
  oxlint: path.resolve(currentDir, "../node_modules/oxlint/bin/oxlint"),
};

const scriptPath = entryMap[tool];
const child = scriptPath
  ? spawn(nodeBinary, [scriptPath, ...toolArgs], { stdio: "inherit", env })
  : spawn(tool, toolArgs, { stdio: "inherit", env, shell: process.platform === "win32" });

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 0);
});
