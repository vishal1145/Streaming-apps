import type { SessionIdentity } from "./session";

declare module "fastify" {
  interface FastifyRequest {
    session: SessionIdentity | null;
  }
}
