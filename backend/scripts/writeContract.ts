import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import openapiTypescript, { astToString } from "openapi-typescript";
import type { OpenAPI3 } from "openapi-typescript";
import { buildServer } from "@/app/buildServer";

const ROOT = resolve(import.meta.dirname, "../..");
const ADDRESSES_BY_APP = {
  frontend: ["/auth/", "/catalog/", "/me/", "/playback/", "/site"],
  admin: ["/auth/", "/admin/"],
};
const SENDS_NO_JSON = ["/auth/google/", "/admin/upload-files"];

function startsWithAny(address: string, beginnings: readonly string[]): boolean {
  return beginnings.some((beginning) => address.startsWith(beginning));
}

const server = await buildServer();
await server.ready();
const description = server.swagger() as OpenAPI3;
await server.close();

for (const [app, beginnings] of Object.entries(ADDRESSES_BY_APP)) {
  const paths = Object.fromEntries(
    Object.entries(description.paths ?? {}).filter(
      ([address]) => startsWithAny(address, beginnings) && !startsWithAny(address, SENDS_NO_JSON),
    ),
  );
  const folder = resolve(ROOT, app, "src/contract");
  await mkdir(folder, { recursive: true });
  const types = await openapiTypescript({ ...description, paths }, { alphabetize: true, immutable: true });
  await writeFile(resolve(folder, "api.d.ts"), astToString(types));
  console.log(`${app}: ${Object.keys(paths).length} addresses written to ${app}/src/contract/api.d.ts`);
}
