import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing } from "@/core/http";
import { JOB_PARAMS_SCHEMA, JOB_BOARD_SCHEMA } from "./jobSchemas";
import * as jobService from "./jobService";

export const jobRoutes: FastifyPluginAsyncZod = async function jobRoutes(server) {
  server.get("/jobs", { schema: { response: dataReply(JOB_BOARD_SCHEMA) } }, async function listJobs(_request, reply) {
    return sendData(reply, await jobService.listJobs());
  });

  server.post(
    "/jobs/:jobId/retry",
    { schema: { response: NOTHING_REPLY, params: JOB_PARAMS_SCHEMA } },
    async function retryJob(request, reply) {
      await jobService.retryJob(request.params.jobId);
      sendNothing(reply);
    },
  );
};
