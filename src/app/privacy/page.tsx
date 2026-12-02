import Link from "next/link";

export const metadata = {
  title: "গোপনীয়তা | Bazar Dor",
  description: "Bazar Dor uses account details for sign-in and profile management.",
};

export default function PrivacyPage() {
  return (
    <main className="wrap inner-page">
      <section className="policy-card">
        <h1>গোপনীয়তা · Privacy</h1>
        <p>Bazar Dor is a market-price dashboard. Anyone can browse the homepage and categories. A Bazar Dor account gives you access to market-by-market product details and your profile.</p>
        <h2>Account information</h2>
        <p>When you register, the app stores your name, email address and a password hash. If you choose Google or GitHub sign-in, the app receives basic account information, such as your provider account ID, name, email and profile image if available. The provider credentials returned to the server are used for authentication. Google sign-in uses your basic profile and email permissions.</p>
        <h2>How we use the information</h2>
        <p>The app uses account information to sign you in, link your sign-in method, display your profile and protect account-only pages. An authentication cookie keeps you signed in until you sign out or the session expires. Vercel hosts the website and Neon stores its authentication records.</p>
        <h2>Updating or deleting information</h2>
        <p>You can update your display name in your profile. To request deletion of your account and associated data, contact the <Link href="https://github.com/devnajmus">project owner</Link> or use the support address shown on the Google sign-in screen. You can revoke Bazar Dor’s access from your Google or GitHub account settings.</p>
      </section>
    </main>
  );
}
