
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  Wallet,
} from "lucide-react";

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

export default function SignupPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await axios.post("/api/users/signup", formData);

      toast.success("Account created! Check your email to verify your account.");
      router.push("/login");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
            "Unable to create your account. Please try again."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F4F7FB] px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_80px_-35px_rgba(15,35,75,0.3)] lg:grid-cols-2">
        {/* Left branding panel */}
        <section className="relative hidden overflow-hidden bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-white/4 blur-2xl" />

          <div className="relative z-10">
            <Link href="/login" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-lg">
                <Wallet className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Finova
              </span>
            </Link>

            <div className="mt-20 max-w-md">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
                Your money, your control
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
                A smarter way to manage your money.
              </h1>

              <p className="mt-6 text-base leading-7 text-blue-100/75">
                Create your Finova account and get started with a digital
                wallet designed to make everyday money management simpler.
              </p>
            </div>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <ShieldCheck className="h-5 w-5 text-blue-100" />
                </div>
                <div>
                  <p className="font-semibold">Account protection</p>
                  <p className="mt-1 text-sm text-blue-100/65">
                    Email verification helps protect your account.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <LockKeyhole className="h-5 w-5 text-blue-100" />
                </div>
                <div>
                  <p className="font-semibold">A secure starting point</p>
                  <p className="mt-1 text-sm text-blue-100/65">
                    Set up your account with your own login credentials.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-blue-100/50">
            © {new Date().getFullYear()} Finova. Built for better money management.
          </p>
        </section>

        {/* Signup form */}
        <section className="flex items-center justify-center px-5 py-8 sm:px-10 sm:py-12 xl:px-14">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <Link href="/login" className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-lg">
                  <Wallet className="h-5 w-5" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-[#071A3D]">
                  Finova
                </span>
              </Link>
            </div>

            <div className="mb-7">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-900/70">
                Get started
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Create your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your details below to start your Finova journey.
              </p>
            </div>

            <Card className="border-0 bg-transparent shadow-none">
              <CardHeader className="hidden p-0">
                <CardTitle>Create your Finova account</CardTitle>
                <CardDescription>
                  Enter your details to get started.
                </CardDescription>
              </CardHeader>

              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="font-semibold text-slate-700">
                      Full name
                    </Label>
                    <Input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      required
                      value={formData.fullName}
                      disabled={loading}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="h-12 rounded-xl border-slate-200 bg-white shadow-none focus-visible:ring-blue-900"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="username" className="font-semibold text-slate-700">
                      Username
                    </Label>
                    <Input
                      id="username"
                      type="text"
                      autoComplete="username"
                      placeholder="Choose a username"
                      required
                      value={formData.username}
                      disabled={loading}
                      onChange={(e) =>
                        setFormData({ ...formData, username: e.target.value })
                      }
                      className="h-12 rounded-xl border-slate-200 bg-white shadow-none focus-visible:ring-blue-900"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-semibold text-slate-700">
                      Email address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      value={formData.email}
                      disabled={loading}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="h-12 rounded-xl border-slate-200 bg-white shadow-none focus-visible:ring-blue-900"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-semibold text-slate-700">
                      Phone number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Enter your phone number"
                      required
                      value={formData.phone}
                      disabled={loading}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="h-12 rounded-xl border-slate-200 bg-white shadow-none focus-visible:ring-blue-900"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="font-semibold text-slate-700">
                      Password
                    </Label>

                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Create a strong password"
                        required
                        value={formData.password}
                        disabled={loading}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        className="h-12 rounded-xl border-slate-200 bg-white pr-12 shadow-none focus-visible:ring-blue-900"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((previous) => !previous)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-slate-700"
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>

                    <p className="text-xs leading-5 text-slate-500">
                      Use a strong password that you don&apos;t use on other websites.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  <Button
                    className="mt-2 h-12 w-full border-blue-950 bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-xl transition hover:opacity-95"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? (
                      "Creating your account..."
                    ) : (
                      <>
                        Create account
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-900" />
                    After signing up, check your email for a verification link
                    before logging in.
                  </div>

                  <p className="pt-1 text-center text-sm text-slate-500">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="font-semibold text-[#0B2855] hover:underline"
                    >
                      Log in
                    </Link>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
