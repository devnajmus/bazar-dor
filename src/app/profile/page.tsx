import Link from "next/link";
import { headers } from "next/headers";
import { getAuth, socialProviders } from "@/lib/auth";
import { requireSession } from "@/lib/session";
import ProviderLinks from "./provider-links";

export default async function ProfilePage() {
  const { user } = await requireSession("/profile");
  const accounts = await getAuth().api.listUserAccounts({ headers: await headers() });
  return <main className="wrap inner-page"><section className="auth-card">
    <h1>আমার প্রোফাইল</h1>
    <dl className="profile-info"><div><dt>নাম</dt><dd>{user.name}</dd></div><div><dt>ইমেইল</dt><dd>{user.email}</dd></div></dl>
    <Link className="primary" href="/profile/edit">তথ্য আপডেট করুন</Link>
    <ProviderLinks available={Object.keys(socialProviders) as ("google" | "github")[]} connected={accounts.map((account) => account.providerId)} />
  </section></main>;
}
