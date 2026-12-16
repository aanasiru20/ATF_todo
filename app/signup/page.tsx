import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

async function signup(formData: FormData) {
  "use server";

  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    redirect("/signup?error=" + encodeURIComponent("Enter an email and password."));
  }
  if (password.length < 6) {
    redirect(
      "/signup?error=" + encodeURIComponent("Password must be at least 6 characters.")
    );
  }

  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    redirect("/signup?error=" + encodeURIComponent(error.message));
  }

  // Supabase returns a user with no identities when the email already has
  // an account and email confirmation is required — treat that as a
  // duplicate-account error instead of silently redirecting.
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    redirect(
      "/signup?error=" + encodeURIComponent("An account with this email already exists.")
    );
  }

  redirect("/dashboard");
}

export default function SignupPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  return (
    <main className="wrap">
      <h1>Sign up</h1>
      <form className="auth-form" action={signup}>
        <input name="email" type="email" placeholder="Email" required />
        <input
          name="password"
          type="password"
          placeholder="Password (min 6 characters)"
          required
        />
        {searchParams.error && <p className="error">{searchParams.error}</p>}
        <button type="submit">Create account</button>
      </form>
      <p className="muted" style={{ marginTop: "1rem" }}>
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </main>
  );
}
