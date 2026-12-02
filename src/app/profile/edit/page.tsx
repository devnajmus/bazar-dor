import { requireSession } from "@/lib/session";
import ProfileForm from "./profile-form";

export default async function EditProfilePage() {
  const { user } = await requireSession("/profile/edit");
  return <main className="wrap inner-page"><section className="auth-card">
    <h1>প্রোফাইল আপডেট</h1>
    <ProfileForm name={user.name} />
  </section></main>;
}
