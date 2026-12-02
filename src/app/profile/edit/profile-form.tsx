"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ProfileForm({ name }: { name: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const newName = String(new FormData(event.currentTarget).get("name") ?? "").trim();
    if (!newName) {
      toast.error("আপনার নাম লিখুন।");
      return;
    }
    setPending(true);
    try {
      const { error } = await authClient.updateUser({ name: newName });
      if (error) throw new Error(error.message);
      toast.success("প্রোফাইল আপডেট হয়েছে।");
      router.replace("/profile");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error && error.message ? error.message : "তথ্য আপডেট করা যায়নি।");
    } finally {
      setPending(false);
    }
  }

  return <form onSubmit={submit} onInvalid={() => toast.error("আপনার নাম লিখুন।")}>
    <label>নাম<input className="input" name="name" defaultValue={name} autoComplete="name" maxLength={100} required /></label>
    <div className="form-actions"><button className="primary" type="submit" disabled={pending}>{pending ? "অপেক্ষা করুন…" : "তথ্য আপডেট করুন"}</button><Link href="/profile">বাতিল</Link></div>
  </form>;
}
