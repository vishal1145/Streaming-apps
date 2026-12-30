import * as zod from "zod";
import { CONVERSION_STEPS } from "@/shared/constants";

export const JOB_PARAMS_SCHEMA = zod.object({ jobId: zod.uuid() });

const _STATUS_SCHEMA = zod.enum(["QUEUED", "RUNNING", "DONE", "FAILED"]);

export const JOB_BOARD_SCHEMA = zod.object({
  jobs: zod.array(
    zod.object({
      id: zod.string(),
      videoName: zod.string(),
      status: _STATUS_SCHEMA,
      currentStep: zod.enum(CONVERSION_STEPS),
      progressPercent: zod.number(),
      workerName: zod.string().nullable(),
      tookSeconds: zod.number().nullable(),
      attempts: zod.number(),
      problem: zod.string().nullable(),
    }),
  ),
  workers: zod.array(
    zod.object({ name: zod.string(), busyPercent: zod.number(), convertingName: zod.string().nullable() }),
  ),
});
