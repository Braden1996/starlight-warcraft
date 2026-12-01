/// <reference types="node" />

import { spawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { dirname } from "node:path";
import process from "node:process";

// This uncached integration check needs the unit-local Bun install and the packaged styles.
const checkout = dirname(realpathSync("node_modules"));
const result = spawnSync("bun", process.argv.slice(2), { cwd: checkout, stdio: "inherit" });
if (result.error) {
  throw result.error;
}
process.exitCode = result.status ?? 1;
