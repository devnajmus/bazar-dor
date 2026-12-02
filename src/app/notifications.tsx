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
    if (result === "error") toast.error("সাইন ইন করা যায়নি। আবার চেষ্টা করুন।", { id: "social-sign-in" });
    if (path === "/signin" && query.has("next") && result !== "error") {
      toast("এই পেজটি দেখতে সাইন ইন করুন।", { id: "protected-route" });
    }
    if (result) {
      const url = new URL(window.location.href);
      url.searchParams.delete("auth");
      window.history.replaceState(null, "", url);
    }
  }, [path, query]);

  return <Toaster position="top-right" />;
}
