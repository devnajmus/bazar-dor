"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Notifications() {
  const path = usePathname();
  const query = useSearchParams();

  useEffect(() => {
    const result = query.get("auth");
    if (result === "success") toast.success("সাইন ইন হয়েছে।", { id: "social-sign-in" });
    if (result === "error") {
      const message = query.get("error") === "account_not_linked"
        ? "আগের পদ্ধতিতে সাইন ইন করে প্রোফাইল থেকে এই সাইন ইন পদ্ধতিটি যুক্ত করুন।"
        : "সাইন ইন করা যায়নি। আবার চেষ্টা করুন।";
      toast.error(message, { id: "social-sign-in" });
    }
    if (result === "linked") toast.success("সাইন ইন পদ্ধতি যুক্ত হয়েছে।", { id: "social-link" });
    if (result === "link-error") toast.error("সাইন ইন পদ্ধতি যুক্ত করা যায়নি। একই ইমেইলের অ্যাকাউন্ট ব্যবহার করুন।", { id: "social-link" });
    if (path === "/signin" && query.has("next") && result !== "error") {
      toast("এই পেজটি দেখতে সাইন ইন করুন।", { id: "protected-route" });
    }
    if (result) {
      const url = new URL(window.location.href);
      url.searchParams.delete("auth");
      url.searchParams.delete("error");
      url.searchParams.delete("error_description");
      window.history.replaceState(null, "", url);
    }
  }, [path, query]);

  return <Toaster position="top-right" />;
}
