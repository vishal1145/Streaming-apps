import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing, signedInSession } from "@/core/http";
import { ADMIN_INVITE_SCHEMA, ADMIN_PARAMS_SCHEMA, ADMIN_LIST_SCHEMA, ROLE_CHANGE_SCHEMA } from "./adminSchemas";
import * as adminService from "./adminService";

export const adminRoutes: FastifyPluginAsyncZod = async function adminRoutes(server) {
  server.get(
    "/admins",
    { schema: { response: dataReply(ADMIN_LIST_SCHEMA) } },
    async function listAdmins(_request, reply) {
      return sendData(reply, await adminService.listAdmins());
    },
  );

  server.post(
    "/admins",
    { schema: { response: NOTHING_REPLY, body: ADMIN_INVITE_SCHEMA } },
    async function inviteAdmin(request, reply) {
      await adminService.inviteAdmin(request.body.email, request.body.role, signedInSession(request).userId);
      sendNothing(reply);
    },
  );

  server.patch(
    "/admins/:adminId",
    { schema: { response: NOTHING_REPLY, params: ADMIN_PARAMS_SCHEMA, body: ROLE_CHANGE_SCHEMA } },
    async function changeRole(request, reply) {
      await adminService.changeRole(request.params.adminId, request.body.role, signedInSession(request).userId);
      sendNothing(reply);
    },
  );

  server.delete(
    "/admins/:adminId",
    { schema: { response: NOTHING_REPLY, params: ADMIN_PARAMS_SCHEMA } },
    async function removeAdmin(request, reply) {
      await adminService.removeAdmin(request.params.adminId, signedInSession(request).userId);
      sendNothing(reply);
    },
  );
};
