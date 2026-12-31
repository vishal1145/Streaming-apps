import { setTimeout as wait } from "node:timers/promises";
import { queueConnection } from "./queueConnection";

const _ANSWERS_WITHIN_MS = 10_000;

export async function checkQueue(): Promise<void> {
  const answer = await Promise.race([queueConnection.ping(), wait(_ANSWERS_WITHIN_MS, null, { ref: false })]);
  if (answer === null) throw new Error("Redis does not answer. Check REDIS_URL in backend/.env.");
}
