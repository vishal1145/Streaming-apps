import type { FastifyRequest } from "fastify";
import { readSessionToken } from "@/core/http";
import * as authService from "./authService";

export async function identifyCaller(request: FastifyRequest): Promise<void> {
  const sessionToken = readSessionToken(request);
  if (sessionToken !== null) request.session = await authService.findCaller(sessionToken);
}
