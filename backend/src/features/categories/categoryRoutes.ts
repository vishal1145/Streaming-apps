import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing, signedInSession } from "@/core/http";
import { CATEGORIES_BODY_SCHEMA, CATEGORY_LIST_SCHEMA } from "./categorySchemas";
import * as categoryService from "./categoryService";

export const categoryRoutes: FastifyPluginAsyncZod = async function categoryRoutes(server) {
  server.get(
    "/categories",
    { schema: { response: dataReply(CATEGORY_LIST_SCHEMA) } },
    async function listCategories(_request, reply) {
      return sendData(reply, await categoryService.listCategories());
    },
  );

  server.put(
    "/categories",
    { schema: { body: CATEGORIES_BODY_SCHEMA, response: NOTHING_REPLY } },
    async function saveCategories(request, reply) {
      const { userId } = signedInSession(request);
      await categoryService.saveCategories(request.body.categories, userId);
      sendNothing(reply);
    },
  );
};
