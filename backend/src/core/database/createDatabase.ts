import { PrismaPg } from "@prisma/adapter-pg";
import type { Env } from "@/core/config";
import { PrismaClient } from "./generated/client";
import type { Database } from "./interfaces/Database";

export function createDatabase(env: Env): Database {
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });
}
