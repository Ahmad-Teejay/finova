
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Clock3,
  LoaderCircle,
  LockKeyhole,
  Mail,
  Pencil,
  Save,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface UserProfile {
  username: string;
  email: string;
  isVerified: boolean;
  createdAt: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/users/profile");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile");
        }

        if (!cancelled) {
          setUser(data.user);
          setUsername(data.user.username);
        }
      } catch (err) {
        console.error("Profile fetch error:", err);

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load profile"
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchProfile();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSave = async () => {
    setError("");
    setMessage("");

    const cleanedUsername = username.trim();

    if (!cleanedUsername) {
      setError("Username is required.");
      return;
    }

    if (cleanedUsername.length < 3 || cleanedUsername.length > 30) {
      setError("Username must be between 3 and 30 characters.");
      return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(cleanedUsername)) {
      setError(
        "Use only letters, numbers, and underscores in your username."
      );
      return;
    }

    if (cleanedUsername === user?.username) {
      setIsEditing(false);
      return;
    }

    try {
      setIsSaving(true);

      const response = await fetch("/api/users/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: cleanedUsername,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to update username.");
        return;
      }

      setUser(data.user);
      setUsername(data.user.username);
      setIsEditing(false);
      setMessage("Your username has been updated successfully.");
    } catch (err) {
      console.error("Update profile error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setUsername(user?.username ?? "");
    setIsEditing(false);
    setError("");
    setMessage("");
  };

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not available";

  const initials = user?.username?.trim().charAt(0).toUpperCase() || "U";

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl animate-pulse">
          <div className="h-4 w-36 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-7 h-8 w-48 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-6 h-48 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="mt-6 h-64 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
        <Card className="w-full max-w-md rounded-2xl dark:border-slate-800 dark:bg-slate-900">
          <CardContent className="p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-950">
              <CircleAlert className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              Unable to load profile
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {error || "Please try again."}
            </p>
            <Button
              onClick={() => window.location.reload()}
              className="mt-5 bg-[#0B2855] text-white hover:bg-[#12396F]"
            >
              Try again
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50/80 px-4 py-6 dark:bg-slate-950 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#0B2855] dark:hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>

        {/* Page heading */}
        <div className="mb-7">
          <p className="text-sm font-medium text-[#0B2855] dark:text-blue-300">
            Account management
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            My Profile
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
            Manage your personal information and account details.
          </p>
        </div>

        {/* Profile identity banner */}
        <section className="relative mb-6 overflow-hidden rounded-2xl bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] p-5 text-white shadow-lg sm:p-7">
          <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-bold shadow-inner sm:h-20 sm:w-20 sm:text-3xl">
                {initials}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="break-all text-xl font-bold sm:text-2xl">
                    {user.username}
                  </h2>

                  {user.isVerified ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/30 bg-emerald-400/15 px-2.5 py-1 text-xs font-medium text-emerald-100">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/15 px-2.5 py-1 text-xs font-medium text-amber-100">
                      <Clock3 className="h-3.5 w-3.5" />
                      Not verified
                    </span>
                  )}
                </div>

                <p className="mt-2 flex min-w-0 items-center gap-2 break-all text-sm text-blue-100/80">
                  <Mail className="h-4 w-4 shrink-0" />
                  {user.email}
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs text-blue-100/70">
                  <CalendarDays className="h-3.5 w-3.5" />
                  Member since {memberSince}
                </p>
              </div>
            </div>

            {!isEditing && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditing(true);
                  setMessage("");
                  setError("");
                }}
                className="shrink-0 border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit profile
              </Button>
            )}
          </div>
        </section>

        {/* Feedback */}
        {message && (
          <div
            role="status"
            className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            {message}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
          >
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Personal information */}
          <Card className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0B2855] dark:bg-blue-950 dark:text-blue-300">
                  <UserRound className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-950 dark:text-white">
                    Personal information
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Your basic account details.
                  </p>
                </div>
              </div>
            </div>

            <CardContent className="space-y-6 p-5 sm:p-6">
              {/* Username */}
              <div className="space-y-2">
                <label
                  htmlFor="username"
                  className="text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Username
                </label>

                {isEditing ? (
                  <>
                    <Input
                      id="username"
                      autoComplete="username"
                      maxLength={30}
                      value={username}
                      onChange={(event) => {
                        setUsername(event.target.value);
                        setError("");
                        setMessage("");
                      }}
                      placeholder="Enter username"
                      className="h-12 rounded-xl bg-slate-50 dark:bg-slate-950"
                    />
                    <p className="text-xs text-slate-500">
                      3–30 characters. Letters, numbers, and underscores only.
                    </p>
                  </>
                ) : (
                  <div className="flex min-h-12 items-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
                    {user.username}
                  </div>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Email address
                </label>
                <div className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 dark:border-slate-700 dark:bg-slate-950">
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="break-all text-sm text-slate-700 dark:text-slate-300">
                    {user.email}
                  </span>
                  <LockKeyhole className="ml-auto h-4 w-4 shrink-0 text-slate-400" />
                </div>
                <p className="text-xs text-slate-500">
                  Email changes are not available from this page.
                </p>
              </div>

              {/* Account status */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Email verification
                </p>
                <div className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 dark:border-slate-700 dark:bg-slate-950">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      {user.isVerified
                        ? "Email address verified"
                        : "Email verification required"}
                    </span>
                  </div>

                  {user.isVerified ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <Clock3 className="h-5 w-5 shrink-0 text-amber-500" />
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 dark:border-slate-800 sm:flex-row">
                  <Button
                    type="button"
                    onClick={handleSave}
                    disabled={
                      isSaving ||
                      !username.trim() ||
                      username.trim() === user.username
                    }
                    className="h-11 rounded-xl bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-md hover:opacity-95 disabled:opacity-50"
                  >
                    {isSaving ? (
                      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="mr-2 h-4 w-4" />
                    )}
                    {isSaving ? "Saving changes..." : "Save changes"}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                    disabled={isSaving}
                    className="h-11 rounded-xl"
                  >
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Account overview */}
          <div className="space-y-6">
            <Card className="rounded-2xl border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="px-5 pb-2 pt-5 sm:px-6">
                <h2 className="font-semibold text-slate-950 dark:text-white">
                  Account overview
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Your Finova membership details.
                </p>
              </div>

              <CardContent className="space-y-4 p-5 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <CalendarDays className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Member since</p>
                      <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                        {memberSince}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Account status</p>
                      <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                        {user.isVerified ? "Verified" : "Unverified"}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                      user.isVerified ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Security shortcut */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50/80 p-5 dark:border-blue-900/60 dark:bg-blue-950/30 sm:p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0B2855] shadow-sm dark:bg-slate-900 dark:text-blue-300">
                <LockKeyhole className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-semibold text-slate-950 dark:text-white">
                Keep your account secure
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Review your transaction PIN and security settings to help
                protect your wallet.
              </p>
              <Link
                href="/dashboard/security"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0B2855] transition hover:underline dark:text-blue-300"
              >
                Manage security
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
