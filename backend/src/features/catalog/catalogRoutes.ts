import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, pageReply, sendData, sendPage } from "@/core/http";
import {
  CATALOG_ROW_LIST_SCHEMA,
  SLUG_PARAMS_SCHEMA,
  TITLES_QUERY_SCHEMA,
  CATALOG_TITLE_SCHEMA,
} from "./catalogSchemas";
import * as catalogService from "./catalogService";

export const catalogRoutes: FastifyPluginAsyncZod = async function catalogRoutes(server) {
  server.get(
    "/catalog/titles",
    { schema: { querystring: TITLES_QUERY_SCHEMA, response: pageReply(CATALOG_TITLE_SCHEMA) } },
    async function listTitles(request, reply) {
      return sendPage(reply, await catalogService.listTitles(request.query));
    },
  );

  server.get(
    "/catalog/titles/:slug",
    { schema: { params: SLUG_PARAMS_SCHEMA, response: dataReply(CATALOG_TITLE_SCHEMA) } },
    async function readTitle(request, reply) {
      return sendData(reply, await catalogService.readTitle(request.params.slug));
    },
  );

  server.get(
    "/catalog/home",
    { schema: { response: dataReply(CATALOG_ROW_LIST_SCHEMA) } },
    async function readHome(_request, reply) {
      return sendData(reply, await catalogService.readHome());
    },
  );
};
