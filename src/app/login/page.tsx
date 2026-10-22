
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, ShieldCheck, Wallet } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResend, setShowResend] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setError("");
      setShowResend(false);
      setLoading(true);

      await axios.post("/api/users/login", {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      toast.success("Login successful");
      router.push("/dashboard");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data;

        setError(responseData?.message || "Something went wrong.");

        if (responseData?.code === "EMAIL_NOT_VERIFIED") {
          setShowResend(true);
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!formData.email.trim()) {
      setError("Please enter your email address first.");
      return;
    }

    try {
      setError("");
      setResendLoading(true);

      const response = await axios.post(
        "/api/users/resend-verification",
        { email: formData.email.trim().toLowerCase() }
      );

      toast.success(
        response.data.message ||
          "If your account needs verification, a new email will be sent shortly."
      );
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Unable to process your request. Please try again."
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F7FB] px-4 py-10 sm:px-6">
      <div className="w-full max-w-md">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071A3D] text-white shadow-lg">
            <Wallet size={27} strokeWidth={1.8} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#071A3D]">
            Finova
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Your money. Your control.
          </p>
        </div>

        <Card className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
          <CardHeader className="space-y-3 px-6 pb-5 pt-7 sm:px-8">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
              <ShieldCheck size={16} />
              Secure account access
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
              Welcome back
            </CardTitle>

            <CardDescription className="text-sm leading-6 text-slate-500">
              Sign in to manage your wallet, track transactions, and access
              your Finova account.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-7 sm:px-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700">
                  Email address
                </Label>

                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="h-11 rounded-lg border-slate-200 bg-white focus-visible:ring-[#0B2855]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="password" className="text-slate-700">
                    Password
                  </Label>
                </div>

                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        password: e.target.value,
                      })
                    }
                    className="h-11 rounded-lg border-slate-200 bg-white pr-11 focus-visible:ring-[#0B2855]"
                  />

                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-slate-900"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  <p>{error}</p>

                  {showResend && (
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      disabled={resendLoading}
                      className="mt-2 font-semibold underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {resendLoading
                        ? "Sending verification email..."
                        : "Resend verification email"}
                    </button>
                  )}
                </div>
              )}

              <Button
                className="mt-2 w-full border-blue-950 bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-xl"
                type="submit"
                disabled={loading || resendLoading}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>

              <p className="pt-1 text-center text-sm text-slate-500">
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-[#0B2855] hover:underline"
                >
                  Create account
                </Link>
              </p>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400">
              <ShieldCheck size={14} />
              Your account security matters to us.
            </div>
          </CardContent>
        </Card>

        <p className="mt-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Finova. All rights reserved.
        </p>
      </div>
    </main>
  );
}
