import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// Prisma 7 no longer auto-loads .env when a config file is present, hence the
// explicit `dotenv/config` import above. The datasource url lives here rather
// than in schema.prisma (Prisma 7 change). The app reads DATABASE_URL via the
// driver adapter in src/lib/prisma.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
