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

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (password !== repeatPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!accepted) {
      setError("Please accept the terms and privacy policy.");
      return;
    }

    setLoading(true);

    try {
      console.log("Register started");

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            full_name: `${firstName} ${lastName}`.trim(),
            role: "player",
          },
          emailRedirectTo:
            "https://app.playervision.nl/login?confirmed=1",
        },
      });

      console.log("Signup result:", data);

      if (error) {
        console.error("Supabase error:", error);
        setError(error.message);
        setLoading(false);
        return;
      }

      setMessage(
        "Account created successfully! Please check your email to confirm your account."
      );

      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setRepeatPassword("");
      setAccepted(false);
    } catch (err: any) {
      console.error("Unexpected error:", err);

      setError(err?.message || "Unexpected error occurred.");
    }

    setLoading(false);
  }

  return (
    <main className="authPage">
      <section className="authCard wide">

        <Link href="/" className="brand centered">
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
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </label>

            <label>
              Last name
              <input
                type="text"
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

          {error && (
            <p className="formMessage errorMessage">
              {error}
            </p>
          )}

          {message && (
            <p className="formMessage successMessage">
              {message}
            </p>
          )}

          <button
            className="button full"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
          </button>

        </form>

        <p className="authFooter">
          Already registered?{" "}
          <Link href="/login">
            Log in
          </Link>
        </p>

      </section>
    </main>
  );
}
