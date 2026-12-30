import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { PAGE_QUERY_SCHEMA, pageReply, sendPage } from "@/core/http";
import { AUDIT_ENTRY_SCHEMA } from "./auditLogSchemas";
import * as auditLogService from "./auditLogService";

export const auditLogRoutes: FastifyPluginAsyncZod = async function auditLogRoutes(server) {
  server.get(
    "/audit-log",
    { schema: { querystring: PAGE_QUERY_SCHEMA, response: pageReply(AUDIT_ENTRY_SCHEMA) } },
    async function listChanges(request, reply) {
      return sendPage(reply, await auditLogService.listChanges(request.query));
    },
  );
};
