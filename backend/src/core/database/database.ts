import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "@/core/config";
import { PrismaClient } from "./generated/client";

const _WAIT_FOR_CONNECTION_MS = 10_000;

export const database = new PrismaClient({
  adapter: new PrismaPg({ connectionString: env.DATABASE_URL }),
  transactionOptions: { maxWait: _WAIT_FOR_CONNECTION_MS },
});
