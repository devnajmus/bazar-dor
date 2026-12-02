import { betterAuth } from "better-auth";
import { DatabaseSync } from "node:sqlite";
import { Pool } from "pg";

export const socialProviders = {
  ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && {
    google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
  }),
  ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET && {
    github: { clientId: process.env.GITHUB_CLIENT_ID, clientSecret: process.env.GITHUB_CLIENT_SECRET },
  }),
};

function createAuth() {
  const connectionString = process.env.DATABASE_URL;
  const secret = process.env.BETTER_AUTH_SECRET;
  if ((process.env.VERCEL || process.env.NETLIFY) && (!connectionString || !secret || !process.env.BETTER_AUTH_URL)) {
    throw new Error("Hosted authentication requires DATABASE_URL, BETTER_AUTH_SECRET and BETTER_AUTH_URL.");
  }

  return betterAuth({
    appName: "Bazar Dor",
    database: connectionString
      ? new Pool({ connectionString, max: 5 })
      : new DatabaseSync(process.env.SQLITE_PATH || "bazar-dor.sqlite"),
    baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    secret,
    account: { encryptOAuthTokens: true },
    emailAndPassword: { enabled: true, autoSignIn: false },
    socialProviders,
  });
}

let auth: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  return auth ??= createAuth();
}
