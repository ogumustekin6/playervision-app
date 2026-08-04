"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (password !== repeatPassword) {
      setError("The passwords do not match.");
      return;
    }

    if (!accepted) {
      setError("You must accept the terms and privacy policy.");
      return;
    }

    setLoading(true);

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          full_name: `${firstName} ${lastName}`.trim(),
          role: "player",
        },
        emailRedirectTo: `${window.location.origin}/login?confirmed=1`,
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    setMessage(
      "Account created. Check your email and click the confirmation link."
    );
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setRepeatPassword("");
    setAccepted(false);
  }

  return (
    <main className="authPage">
      <section className="authCard wide">
        <Link className="brand centered" href="/">
          <span className="brandMark">PV</span>
          <span>PLAYERVISION</span>
        </Link>

        <p className="eyebrow">JOIN PLAYERVISION</p>
        <h1>Create your player account</h1>

        <form onSubmit={handleSubmit}>
          <div className="twoColumns">
            <label>
              First name
              <input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </label>

            <label>
              Last name
              <input
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </label>
          </div>

          <label>
            Email address
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <div className="twoColumns">
            <label>
              Password
              <input
                type="password"
                placeholder="At least 8 characters"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <label>
              Repeat password
              <input
                type="password"
                placeholder="Repeat password"
                minLength={8}
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
                required
              />
            </label>
          </div>

          <label className="check">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            I agree to the terms and privacy policy.
          </label>

          {error && <p className="formMessage errorMessage">{error}</p>}
          {message && <p className="formMessage successMessage">{message}</p>}

          <button className="button full" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="authFooter">
          Already registered? <Link href="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}
