"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

type Provider = "google" | "github";
const names: Record<Provider, string> = { google: "Google", github: "GitHub" };

export default function ProviderLinks({ available, connected }: {
  available: Provider[];
  connected: string[];
}) {
  const [pending, setPending] = useState(false);

  async function link(provider: Provider) {
    setPending(true);
    try {
      const result = await authClient.linkSocial({
        provider,
        callbackURL: "/profile?auth=linked",
        errorCallbackURL: "/profile?auth=link-error",
      });
      if (result.error) throw new Error(result.error.message);
    } catch {
      toast.error("সাইন ইন পদ্ধতি যুক্ত করা যায়নি। একই ইমেইলের অ্যাকাউন্ট ব্যবহার করুন।");
      setPending(false);
    }
  }

  if (!available.length) return null;
  return <section className="profile-providers">
    <h2>সাইন ইন পদ্ধতি</h2>
    <div className="social-row">
      {available.map((provider) => connected.includes(provider)
        ? <span className="category-chip" key={provider}>{names[provider]} যুক্ত আছে</span>
        : <button className="secondary" key={provider} onClick={() => link(provider)} disabled={pending}>{names[provider]} যুক্ত করুন</button>)}
    </div>
  </section>;
}
