import AuthForm from "../auth-form";
import { socialProviders } from "@/lib/auth";
import { returnPath } from "@/lib/return-path";

export const metadata = { title: "সাইন ইন | বাজার দর" };
export const dynamic = "force-dynamic";

export default async function SignIn({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <AuthForm next={returnPath(next)} providers={Object.keys(socialProviders) as ("google" | "github")[]} />;
}
