
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type VerificationStatus = "loading" | "success" | "error";

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<VerificationStatus>("loading");
  const [message, setMessage] = useState("Verifying your email...");
  const hasStarted = useRef(false);

  useEffect(() => {
    // Prevent the request from running twice in development.
    if (hasStarted.current) return;
    hasStarted.current = true;

    async function verifyEmail() {
      try {
        const token = new URLSearchParams(window.location.search).get("token");

        if (!token) {
          setStatus("error");
          setMessage("The verification link is missing its token.");
          return;
        }

        const response = await fetch(
          `/api/users/verify-email?token=${encodeURIComponent(token)}`,
          { method: "GET" }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          setStatus("error");
          setMessage(
            data.message || "Verification failed. Please request a new link."
          );
          return;
        }

        setStatus("success");
        setMessage(data.message || "Your email has been verified successfully.");
      } catch {
        setStatus("error");
        setMessage("Something went wrong. Please try again.");
      }
    }

    verifyEmail();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-8 text-center shadow-xl">
        <div className="mb-5 text-4xl">
          {status === "loading" ? "⏳" : status === "success" ? "✓" : "!"}
        </div>

        <h1 className="mb-3 text-2xl font-bold">
          {status === "loading"
            ? "Verifying your email"
            : status === "success"
              ? "Email verified!"
              : "Verification failed"}
        </h1>

        <p className="mb-6 text-sm leading-6 text-slate-300">{message}</p>

        {status !== "loading" && (
          <Link
            href="/login"
            className="inline-flex rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Go to Login
          </Link>
        )}
      </section>
    </main>
  );
}
