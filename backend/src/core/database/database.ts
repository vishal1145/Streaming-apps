import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "@/core/config";
import { PrismaClient } from "./generated/client";

export const database = new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });
