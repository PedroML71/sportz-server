import "dotenv/config";
import { drizzle as drizzleDev } from "drizzle-orm/node-postgres";
import { drizzle as drizzleProd } from "drizzle-orm/postgres-js";
import postgres from "postgres";

export const db =
  process.env.NODE_ENV === "production"
    ? drizzleProd({ client: postgres(process.env.DATABASE_URL!) })
    : drizzleDev(process.env.DATABASE_URL!);
