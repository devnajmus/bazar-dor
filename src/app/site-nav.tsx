"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import type { Category } from "./market";

export function CategoryNav({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  return <nav className="category-nav" aria-label="পণ্যের ক্যাটাগরি"><div className="wrap nav-items">
    {categories.map(({ slug, nameBn, icon }) => {
      const href = `/category/${slug}`;
      return <Link className="category-chip" href={href} aria-current={pathname === href ? "page" : undefined} key={slug}><span aria-hidden="true">{icon}</span> {nameBn}</Link>;
    })}
  </div></nav>;
}

export function AccountNav() {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function signOut() {
    setPending(true);
    try {
      const { error } = await authClient.signOut();
      if (error) throw new Error(error.message);
      toast.success("সাইন আউট হয়েছে।");
      router.replace("/");
      router.refresh();
    } catch {
      toast.error("সাইন আউট করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setPending(false);
    }
  }

  if (isPending) return <span className="account-skeleton skeleton" aria-label="অ্যাকাউন্ট লোড হচ্ছে" />;
  return <div className="account-nav">
    {data ? <>
      <Link className="secondary" href="/profile">প্রোফাইল</Link>
      <button className="secondary" onClick={signOut} disabled={pending}>সাইন আউট</button>
    </> : <>
      <Link className="secondary" href="/signin">সাইন ইন</Link>
      <Link className="primary" href="/signup">সাইন আপ</Link>
    </>}
  </div>;
}
