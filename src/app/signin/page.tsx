import AuthForm from "../auth-form";
import { socialProviders } from "@/lib/auth";

export const metadata = { title: "সাইন ইন | বাজার দর" };
export const dynamic = "force-dynamic";

export default async function SignIn({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <AuthForm next={safeNext(next)} providers={Object.keys(socialProviders) as ("google" | "github")[]} />;
}

function safeNext(value: unknown) {
  return typeof value === "string" && /^\/(?:product\/[a-z0-9-]+|profile(?:\/edit)?)$/.test(value) ? value : "/";
}
