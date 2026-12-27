import { loadEnv } from "@/core/config";
import { createErrorReporter, stopOnUnexpectedFailure } from "@/core/error-handling";
import { closeOnStopSignal } from "@/core/http";
import { createLogger } from "@/core/logging";
import { createApi } from "./createApi";

const _env = loadEnv();
const _server = await createApi(_env);

closeOnStopSignal(_server);
stopOnUnexpectedFailure(createErrorReporter(createLogger(_env)), () => _server.close());
await _server.listen({ host: _env.API_HOST, port: _env.API_PORT });
