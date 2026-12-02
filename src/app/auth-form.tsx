"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

type Provider = "google" | "github";

export default function AuthForm({ signup = false, next = "/", providers }: {
  signup?: boolean;
  next?: string;
  providers: Provider[];
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const title = signup ? "সাইন আপ" : "সাইন ইন";
  const query = next === "/" ? "" : `?next=${encodeURIComponent(next)}`;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (!email || !password || (signup && (!name || password.length < 8))) {
      toast.error("ফর্মটি পূরণ করুন। নতুন পাসওয়ার্ডে অন্তত ৮টি অক্ষর রাখুন।");
      return;
    }

    setPending(true);
    try {
      if (signup) {
        const result = await authClient.signUp.email({ name, email, password });
        if (result.error) throw new Error(result.error.message);
        toast.success("অ্যাকাউন্ট তৈরি হয়েছে। এবার সাইন ইন করুন।");
        router.replace(`/signin${query}`);
      } else {
        const result = await authClient.signIn.email({ email, password });
        if (result.error) throw new Error(result.error.message);
        toast.success("সাইন ইন হয়েছে।");
        router.replace(next);
        router.refresh();
      }
    } catch (error) {
      toast.error(error instanceof Error && error.message ? error.message : "আবার চেষ্টা করুন।");
    } finally {
      setPending(false);
    }
  }

  async function signInSocial(provider: Provider) {
    if (!providers.includes(provider)) {
      toast.error(`${provider === "google" ? "Google" : "GitHub"} সাইন ইন এখন চালু নেই।`);
      return;
    }
    setPending(true);
    try {
      const result = await authClient.signIn.social({
        provider,
        callbackURL: `${next}?auth=success`,
        errorCallbackURL: `/signin?auth=error&next=${encodeURIComponent(next)}`,
      });
      if (result.error) throw new Error(result.error.message);
    } catch (error) {
      toast.error(error instanceof Error && error.message ? error.message : "সাইন ইন করা যায়নি।");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="wrap inner-page">
      <section className="auth-card">
        <h1>{title}</h1>
        <p className="muted">{signup ? "পণ্যের বিস্তারিত দাম দেখতে অ্যাকাউন্ট তৈরি করুন।" : "আপনার অ্যাকাউন্টে প্রবেশ করুন।"}</p>
        <form onSubmit={submit} onInvalid={() => toast.error("ফর্মের চিহ্নিত তথ্য ঠিক করুন।", { id: "form-validation" })}>
          {signup && <label>নাম<input className="input" name="name" autoComplete="name" maxLength={100} required /></label>}
          <label>ইমেইল<input className="input" name="email" type="email" autoComplete="email" required /></label>
          <label>পাসওয়ার্ড<input className="input" name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={signup ? 8 : undefined} maxLength={128} required /></label>
          <button className="primary" type="submit" disabled={pending}>{pending ? "অপেক্ষা করুন…" : title}</button>
        </form>
        <div className="divider">অথবা</div>
        <div className="social-row">
          <button className="secondary" onClick={() => signInSocial("google")} disabled={pending}>Google</button>
          <button className="secondary" onClick={() => signInSocial("github")} disabled={pending}>GitHub</button>
        </div>
        <p className="auth-switch">{signup ? "অ্যাকাউন্ট আছে?" : "অ্যাকাউন্ট নেই?"} <Link href={(signup ? "/signin" : "/signup") + query}>{signup ? "সাইন ইন" : "সাইন আপ"}</Link></p>
      </section>
    </main>
  );
}
