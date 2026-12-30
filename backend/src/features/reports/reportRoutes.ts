import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, sendData } from "@/core/http";
import { REPORT_QUERY_SCHEMA, REPORT_SCHEMA, TODAY_SCHEMA, WATCHED_TITLE_LIST_SCHEMA } from "./reportSchemas";
import * as reportService from "./reportService";

export const reportRoutes: FastifyPluginAsyncZod = async function reportRoutes(server) {
  server.get(
    "/reports/today",
    { schema: { response: dataReply(TODAY_SCHEMA) } },
    async function readToday(_request, reply) {
      return sendData(reply, await reportService.readToday());
    },
  );

  server.get(
    "/reports/watching-now",
    { schema: { response: dataReply(WATCHED_TITLE_LIST_SCHEMA) } },
    async function readWatchingNow(_request, reply) {
      return sendData(reply, await reportService.readWatchingNow());
    },
  );

  server.get(
    "/reports",
    { schema: { querystring: REPORT_QUERY_SCHEMA, response: dataReply(REPORT_SCHEMA) } },
    async function readReport(request, reply) {
      return sendData(reply, await reportService.readReport(request.query.days));
    },
  );
};
