import { loadEnv } from "@/platform/config";
import { createApi } from "./createApi";

const _env = loadEnv();
const _server = await createApi(_env);

await _server.listen({ host: _env.API_HOST, port: _env.API_PORT });
