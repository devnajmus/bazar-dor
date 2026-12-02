import { loadEnvFile } from "node:process";
import { existsSync } from "node:fs";

async function migrate() {
  for (const file of [".env.local", ".env"]) {
    if (existsSync(file)) loadEnvFile(file);
  }
  const { getAuth } = await import("../src/lib/auth");
  const context = await getAuth().$context;
  await context.runMigrations();
}

migrate().then(() => {
  console.log("Better Auth schema is ready.");
  process.exit(0);
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
