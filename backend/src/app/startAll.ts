import { env } from "@/core/config";
import { logger } from "@/core/logging";
import { checkQueue } from "@/core/queue";
import { buildServer } from "./buildServer";
import { startScheduler } from "./scheduler";
import type { RunningPart } from "./types/running";
import { startWorker } from "./worker";

export async function startAll(): Promise<RunningPart> {
  await checkQueue();
  const server = await buildServer();
  const worker = await startWorker();
  await server.listen({ host: env.API_HOST, port: env.API_PORT });
  const scheduler = await startScheduler();
  logger.info(`Kissa is running on port ${env.API_PORT}: API, worker and scheduler.`);

  return {
    async finish() {
      await scheduler.finish();
      await worker.finish();
      await server.close();
    },
    async stopNow() {
      await Promise.all([scheduler.stopNow(), worker.stopNow()]);
      await server.close();
    },
  };
}
