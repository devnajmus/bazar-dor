import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "./auth";

export async function requireSession(path: string) {
  const requestHeaders = await headers();
  const cookie = requestHeaders.get("cookie") ?? "";
  if (/(?:^|;\s*)(?:__Secure-)?better-auth\.session_token=/.test(cookie)) {
    const session = await getAuth().api.getSession({ headers: requestHeaders });
    if (session) return session;
  }
  redirect(`/signin?next=${encodeURIComponent(path)}`);
}
