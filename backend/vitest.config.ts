import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const TEST_DATABASE_URL = process.env["TEST_DATABASE_URL"] ?? "postgresql://no-database@localhost:1/none";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "node",
    include: ["src/**/__tests__/**/*.test.ts"],
    env: { DATABASE_URL: TEST_DATABASE_URL },
  },
});
