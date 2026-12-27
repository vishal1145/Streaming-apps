import { defineConfig } from "tsup";

export default defineConfig({
  entry: { api: "src/app/api.ts", worker: "src/app/worker.ts", scheduler: "src/app/scheduler.ts" },
  format: ["esm"],
  target: "node22",
  platform: "node",
  outDir: "dist",
  clean: true,
  sourcemap: true,
});
