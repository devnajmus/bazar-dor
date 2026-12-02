import AuthForm from "../auth-form";
import { socialProviders } from "@/lib/auth";

export const metadata = { title: "সাইন আপ | বাজার দর" };
export const dynamic = "force-dynamic";

export default async function SignUp({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const destination = typeof next === "string" && /^\/(?:product\/[a-z0-9-]+|profile(?:\/edit)?)$/.test(next) ? next : "/";
  return <AuthForm signup next={destination} providers={Object.keys(socialProviders) as ("google" | "github")[]} />;
}
