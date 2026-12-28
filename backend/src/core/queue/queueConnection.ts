import { Redis } from "ioredis";
import { env } from "@/core/config";

export const queueConnection = new Redis(env.REDIS_URL, { maxRetriesPerRequest: null, lazyConnect: true });
