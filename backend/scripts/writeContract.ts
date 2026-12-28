import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { buildServer } from "@/app/buildServer";

const CONTRACT_PATH = resolve(import.meta.dirname, "../../frontend/src/contract/openapi/openapi.json");

const server = await buildServer();
await server.ready();
await mkdir(dirname(CONTRACT_PATH), { recursive: true });
await writeFile(CONTRACT_PATH, `${JSON.stringify(server.swagger(), null, 2)}\n`);
await server.close();

console.log(`API description written to ${CONTRACT_PATH}`);
