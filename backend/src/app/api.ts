import { env } from "@/core/config";
import { stopOnUnexpectedFailure } from "@/core/error-handling";
import { closeOnStopSignal } from "@/core/http";
import { buildServer } from "./buildServer";

const _server = await buildServer();

closeOnStopSignal(_server);
stopOnUnexpectedFailure(() => _server.close());
await _server.listen({ host: env.API_HOST, port: env.API_PORT });
