"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function Sort({ value, slug }: { value: string; slug: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label className="sort">
      সাজান
      <select className="select" value={value} disabled={pending} onChange={(event) => {
        const sort = event.target.value;
        startTransition(() => router.replace(`/category/${slug}${sort ? `?sort=${sort}` : ""}`, { scroll: false }));
      }}>
        <option value="">ডিফল্ট</option>
        <option value="asc">দাম: কম থেকে বেশি</option>
        <option value="desc">দাম: বেশি থেকে কম</option>
      </select>
    </label>
  );
}
