import type { FastifyRequest } from "fastify";
import { accessDenied, signInRequired } from "@/core/error-handling";
import { ROLE_RANK } from "@/shared/constants";
import type { Role } from "@/shared/types";
import type { SessionIdentity } from "./types/session";

export function signedInSession(request: FastifyRequest): SessionIdentity {
  if (request.session === null) throw signInRequired();
  return request.session;
}

export async function requireSignedIn(request: FastifyRequest): Promise<void> {
  signedInSession(request);
}

export function requireRole(lowestRole: Role) {
  return async function allowRoleOrHigher(request: FastifyRequest): Promise<void> {
    const session = signedInSession(request);
    if (ROLE_RANK[session.role] < ROLE_RANK[lowestRole]) throw accessDenied();
  };
}
