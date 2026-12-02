import { loadEnvFile } from "node:process";
import { existsSync } from "node:fs";
import { Client } from "pg";

async function migrate() {
  if (process.argv.includes("--vercel") && process.env.VERCEL_ENV !== "production") {
    return;
  }

  for (const file of [".env.local", ".env"]) {
    if (existsSync(file)) loadEnvFile(file);
  }

  const { getAuth } = await import("../src/lib/auth");
  const context = await getAuth().$context;
  const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!connectionString) {
    await context.runMigrations();
    console.log("Better Auth schema is ready.");
    return;
  }

  // Keep simultaneous production deployments from applying the same schema changes.
  const lock = new Client({ connectionString });
  await lock.connect();
  try {
    await lock.query("SELECT pg_advisory_lock($1)", [27107024]);
    await context.runMigrations();
    console.log("Better Auth schema is ready.");
  } finally {
    await lock.end();
  }
}

migrate().then(() => process.exit(0)).catch((error) => {
  console.error(error instanceof Error ? error.message : "Database migration failed.");
  process.exit(1);
});
