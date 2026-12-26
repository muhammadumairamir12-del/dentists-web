"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirebaseApp } from "@/lib/firebase";

export default function StaffLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const auth = getAuth(getFirebaseApp());
      const cred = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const idToken = await cred.user.getIdToken(true);

      const res = await fetch("/api/staff/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });

      const data = (await res.json()) as {
        redirectTo?: string;
        error?: string;
      };

      if (!res.ok) {
        setError(data.error || "Unable to verify staff permissions.");
        return;
      }

      router.push(data.redirectTo || "/admin");
      router.refresh();
    } catch {
      setError("Incorrect email or password, or Firebase Auth is not configured.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-light-surface">
      {/* Left Studio Visual Panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-gutter-2xl bg-navy-text text-light-on-primary overflow-hidden">
        <img
          src="/images/new-patients-lounge.jpg"
          alt="BrightNest Dental Studio Lounge"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-light-surface text-button-blue flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">dentistry</span>
          </div>
          <div>
            <p className="font-headline text-title-md text-light-on-primary">
              BrightNest Dental
            </p>
            <p className="font-label text-label-sm text-light-primary-container">
              Willowbrook Studio • Staff Portal
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-md rounded-xl bg-light-surface/95 backdrop-blur-sm p-gutter-lg text-navy-text shadow-xl">
          <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-button-blue">
            <span className="w-2 h-2 rounded-full bg-button-blue" />
            Authorized Clinic Personnel Only
          </span>
          <h2 className="font-headline text-title-lg text-navy-text mt-1">
            Calm, coordinated patient care
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Sign in with your BrightNest staff credentials to manage daily
            appointments, check-ins, and clinical notes.
          </p>
        </div>
      </div>

      {/* Right Sign-In Form */}
      <div className="flex items-center justify-center p-gutter-lg lg:p-gutter-2xl">
        <div className="w-full max-w-md rounded-xl bg-light-surface border border-light-outline-variant p-gutter-xl shadow-xl shadow-navy-text/10 flex flex-col gap-gutter-md">
          <span className="px-3 py-1 rounded-full bg-soft-blue border border-light-outline-variant font-label text-label-sm text-button-blue w-fit">
            Admin &amp; Provider Access
          </span>

          <div>
            <h1 className="font-display text-headline-lg text-navy-text">
              Staff Sign In
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Enter your clinic email and password to continue
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-md bg-light-error/10 border border-light-error/30 px-4 py-3 font-body text-body-md text-light-error"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="staffEmail"
                className="font-label text-label-md text-navy-text"
              >
                Clinic Email
              </label>
              <input
                id="staffEmail"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dr.vance@brightnestdental.com"
                className="rounded-md border border-light-outline-variant bg-soft-blue/40 px-3.5 py-2.5 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="staffPassword"
                className="font-label text-label-md text-navy-text"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="staffPassword"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 pr-10 font-body text-body-md text-navy-text focus:border-button-blue focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  <span className="material-symbols-outlined text-lg">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-md bg-button-blue text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container disabled:opacity-60 transition-colors cursor-pointer"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="pt-3 border-t border-light-outline-variant/60 flex items-center justify-between text-label-sm font-label text-light-on-surface-variant">
            <span>Accounts are provisioned internally.</span>
            <Link href="/" className="text-button-blue hover:underline">
              Public Site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
