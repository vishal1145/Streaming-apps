import { defineConfig } from "tsup";

export default defineConfig({
  entry: { api: "src/apps/api.ts", worker: "src/apps/worker.ts", scheduler: "src/apps/scheduler.ts" },
  format: ["esm"],
  target: "node22",
  platform: "node",
  outDir: "dist",
  clean: true,
  sourcemap: true,
});
