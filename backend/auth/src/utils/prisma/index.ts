import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/ecom?schema=public";
const adapter = new PrismaPg({connectionString});
const prisma = new PrismaClient({adapter});

export {prisma};


