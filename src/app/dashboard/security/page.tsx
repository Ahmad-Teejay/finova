
"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  CircleCheck,
  Fingerprint,
  ArrowLeft,
  Info,
} from "lucide-react";
import Link from "next/link";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SecurityPage() {
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);
  const [loading, setLoading] = useState(false);

  const validPin = /^\d{4}$/.test(pin);
  const pinsMatch = pin.length === 4 && pin === confirmPin;

  const handleCreatePin = async () => {
    if (!validPin) {
      toast.error("PIN must be exactly 4 digits");
      return;
    }

    if (pin !== confirmPin) {
      toast.error("PINs do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "/api/users/security/pin",
        { pin, confirmPin }
      );

      toast.success(
        response.data.message || "Transaction PIN created successfully"
      );

      setPin("");
      setConfirmPin("");
      setShowPin(false);
      setShowConfirmPin(false);
    } catch (error: unknown) {
      console.error("PIN creation error:", error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Failed to create PIN"
        );
      } else {
        toast.error("Failed to create PIN");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50/80 px-4 py-6 dark:bg-slate-950 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Back navigation */}
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#0B2855] dark:hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>

        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-[#0B2855] dark:bg-blue-950 dark:text-blue-300">
            <ShieldCheck className="h-6 w-6" />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            PIN & Security
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
            Manage your transaction security and protect your Finova wallet.
          </p>
        </div>

        {/* Security banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-8 h-32 w-32 rounded-full border border-white/10" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
                <ShieldCheck className="h-3.5 w-3.5" />
                Transaction protection
              </div>

              <h2 className="text-xl font-bold sm:text-2xl">
                Your security starts here.
              </h2>

              <p className="mt-2 text-sm leading-6 text-blue-100/80">
                Create a private 4-digit transaction PIN to help protect
                transfers and other sensitive wallet actions.
              </p>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-2xl border border-white/15 bg-white/10 sm:self-center">
              <LockKeyhole className="h-10 w-10 text-blue-100" />
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
          {/* Create PIN */}
          <Card className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0B2855] dark:bg-blue-950 dark:text-blue-300">
                  <Fingerprint className="h-5 w-5" />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-950 dark:text-white">
                    Create transaction PIN
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Choose a PIN you can remember.
                  </p>
                </div>
              </div>
            </div>

            <CardContent className="space-y-6 p-5 sm:p-6">
              {/* PIN field */}
              <div className="space-y-2">
                <Label htmlFor="pin" className="text-sm font-medium">
                  New transaction PIN
                </Label>

                <div className="relative">
                  <Input
                    id="pin"
                    type={showPin ? "text" : "password"}
                    inputMode="numeric"
                    autoComplete="new-password"
                    pattern="[0-9]*"
                    maxLength={4}
                    placeholder="Enter 4-digit PIN"
                    value={pin}
                    onChange={(event) =>
                      setPin(event.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    className="h-12 rounded-xl border-slate-200 bg-slate-50 pr-12 tracking-[0.3em] focus-visible:ring-[#0B2855] dark:border-slate-700 dark:bg-slate-950"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPin((current) => !current)}
                    aria-label={showPin ? "Hide PIN" : "Show PIN"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    {showPin ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-500">
                    Use exactly 4 numbers.
                  </p>
                  <p
                    className={`text-xs ${
                      validPin ? "text-emerald-600" : "text-slate-400"
                    }`}
                  >
                    {pin.length}/4 digits
                  </p>
                </div>
              </div>

              {/* Confirm PIN field */}
              <div className="space-y-2">
                <Label htmlFor="confirmPin" className="text-sm font-medium">
                  Confirm transaction PIN
                </Label>

                <div className="relative">
                  <Input
                    id="confirmPin"
                    type={showConfirmPin ? "text" : "password"}
                    inputMode="numeric"
                    autoComplete="new-password"
                    pattern="[0-9]*"
                    maxLength={4}
                    placeholder="Re-enter your PIN"
                    value={confirmPin}
                    onChange={(event) =>
                      setConfirmPin(
                        event.target.value.replace(/\D/g, "").slice(0, 4)
                      )
                    }
                    className="h-12 rounded-xl border-slate-200 bg-slate-50 pr-12 tracking-[0.3em] focus-visible:ring-[#0B2855] dark:border-slate-700 dark:bg-slate-950"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPin((current) => !current)
                    }
                    aria-label={
                      showConfirmPin ? "Hide confirmation PIN" : "Show confirmation PIN"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    {showConfirmPin ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {confirmPin.length === 4 && (
                  <p
                    className={`flex items-center gap-1.5 text-xs ${
                      pinsMatch ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {pinsMatch ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Info className="h-3.5 w-3.5" />
                    )}
                    {pinsMatch ? "PINs match" : "PINs do not match"}
                  </p>
                )}
              </div>

              {/* Submit */}
              <Button
                type="button"
                onClick={handleCreatePin}
                disabled={loading || !validPin || !pinsMatch}
                className="h-12 w-full rounded-xl bg-linear-to-r from-[#071A3D] to-[#0B2855] font-semibold text-white shadow-md transition hover:from-[#0B2855] hover:to-[#12396F] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Creating PIN..." : "Create transaction PIN"}
              </Button>

              <p className="text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
                Never share your transaction PIN with anyone, including
                someone claiming to represent Finova.
              </p>
            </CardContent>
          </Card>

          {/* Security tips */}
          <div className="space-y-5">
            <Card className="rounded-2xl border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="px-5 pb-3 pt-5 sm:px-6">
                <h2 className="font-semibold text-slate-950 dark:text-white">
                  Security checklist
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  A few ways to protect your wallet.
                </p>
              </div>

              <CardContent className="space-y-4 px-5 pb-5 sm:px-6">
                <div className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      Choose a private PIN
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Avoid obvious combinations such as 1234 or your birth year.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      Keep credentials private
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Never disclose your password or transaction PIN.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      Protect your account
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Sign out when using a shared or public computer.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/80 p-5 dark:border-blue-900/60 dark:bg-blue-950/30">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0B2855] dark:text-blue-300" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Your security matters
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    Your PIN should be stored securely as a hash on the server,
                    never as plain text. Server-side validation is essential
                    even when this form validates the PIN.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
