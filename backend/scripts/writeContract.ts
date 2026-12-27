import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { createApi } from "@/apps/createApi";
import { loadEnv } from "@/platform/config";

const CONTRACT_PATH = resolve(import.meta.dirname, "../../frontend/src/contract/openapi/openapi.json");

const server = await createApi(loadEnv({ NODE_ENV: "test" }));
await server.ready();
await mkdir(dirname(CONTRACT_PATH), { recursive: true });
await writeFile(CONTRACT_PATH, `${JSON.stringify(server.swagger(), null, 2)}\n`);
await server.close();

console.log(`API description written to ${CONTRACT_PATH}`);
