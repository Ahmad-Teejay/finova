
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDownToLine,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const quickAmounts = [1000, 5000, 10000, 20000];

const formatNaira = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(value);

export default function AddMoneyPage() {
  const router = useRouter();
  const verificationStarted = useRef(false);

  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    const verifyPayment = async () => {
      const params = new URLSearchParams(window.location.search);
      const reference = params.get("reference");

      if (!reference || verificationStarted.current) return;

      verificationStarted.current = true;
      setIsVerifying(true);
      setError("");
      setSuccess("");

      try {
        const response = await fetch(
          `/api/payments/verify?reference=${encodeURIComponent(reference)}`,
          { cache: "no-store" }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(
            data.message ||
              "Payment verification failed. Please try again."
          );
          return;
        }

        const verifiedAmount =
          typeof data.amount === "number" &&
          Number.isFinite(data.amount)
            ? data.amount
            : null;

        setSuccess(
          verifiedAmount !== null
            ? `${formatNaira(verifiedAmount)} has been added to your wallet.`
            : data.message ||
                "Your payment was verified successfully."
        );

        window.setTimeout(() => {
          router.replace("/dashboard");
        }, 1800);
      } catch (verificationError) {
        console.error(
          "Payment verification error:",
          verificationError
        );
        setError(
          "Unable to verify your payment. Please refresh and try again."
        );
      } finally {
        setIsVerifying(false);
      }
    };

    void verifyPayment();
  }, [router]);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const numericAmount = Number(amount);

    if (
      !amount.trim() ||
      !Number.isFinite(numericAmount)
    ) {
      setError("Please enter a valid amount.");
      return;
    }

    if (numericAmount < 100) {
      setError("The minimum amount you can add is ₦100.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "/api/payments/initialize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: numericAmount,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "We couldn't start your payment. Please try again."
        );
        return;
      }

      if (
        typeof data.authorizationUrl !== "string" ||
        !data.authorizationUrl
      ) {
        setError(
          "The payment provider did not return a checkout link. Please try again."
        );
        return;
      }

      window.location.href = data.authorizationUrl;
    } catch (paymentError) {
      console.error(
        "Payment initialization error:",
        paymentError
      );
      setError(
        "Something went wrong. Check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F4F7FB] px-4 py-8 text-slate-900 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-900/70">
              Finova wallet
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Add money
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Fund your wallet securely and keep your next
              transaction moving.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm">
            <ShieldCheck className="h-4 w-4" />
            Secure checkout
          </div>
        </header>

        {isVerifying && (
          <div className="mb-5 flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 text-sm text-blue-900 shadow-sm">
            <LoaderCircle className="h-5 w-5 animate-spin" />
            Confirming your payment with the payment provider…
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.8fr)]">
          <Card className="overflow-hidden rounded-3xl border-0 bg-white shadow-[0_18px_60px_-35px_rgba(15,35,75,0.3)]">
            <div className="bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] px-6 py-7 text-white sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                    <Wallet className="h-5 w-5" />
                  </div>

                  <p className="text-sm font-medium text-blue-100/80">
                    Wallet top-up
                  </p>

                  <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                    Add funds to Finova
                  </h2>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                  <ArrowDownToLine className="h-5 w-5" />
                </div>
              </div>

              <p className="mt-5 max-w-md text-sm leading-6 text-blue-100/75">
                Choose an amount, continue to secure checkout,
                and return to Finova after your payment is confirmed.
              </p>
            </div>

            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-3">
                  <Label
                    htmlFor="amount"
                    className="text-sm font-semibold text-slate-800"
                  >
                    How much would you like to add?
                  </Label>

                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                      ₦
                    </span>

                    <Input
                      id="amount"
                      type="number"
                      inputMode="decimal"
                      min="100"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={(event) => {
                        setAmount(event.target.value);
                        setError("");
                        setSuccess("");
                      }}
                      disabled={isSubmitting || isVerifying}
                      aria-describedby="amount-help"
                      className="h-14 rounded-2xl border-slate-200 pl-10 text-lg font-semibold shadow-none placeholder:text-slate-300 focus-visible:ring-blue-900"
                    />
                  </div>

                  <div
                    id="amount-help"
                    className="flex flex-wrap justify-between gap-2 text-xs text-slate-500"
                  >
                    <span>Minimum top-up: ₦100</span>

                    {amount.trim() !== "" &&
                      Number(amount) > 0 &&
                      Number.isFinite(Number(amount)) && (
                        <span className="font-semibold text-slate-700">
                          {formatNaira(Number(amount))}
                        </span>
                      )}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-800">
                    Quick select
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {quickAmounts.map((quickAmount) => {
                      const selected =
                        amount === String(quickAmount);

                      return (
                        <button
                          key={quickAmount}
                          type="button"
                          onClick={() => {
                            setAmount(String(quickAmount));
                            setError("");
                            setSuccess("");
                          }}
                          disabled={isSubmitting || isVerifying}
                          aria-pressed={selected}
                          className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                            selected
                              ? "border-blue-900 bg-blue-50 text-blue-950 ring-2 ring-blue-900/10"
                              : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-slate-50"
                          }`}
                        >
                          {formatNaira(quickAmount).replace(
                            "NGN",
                            "₦"
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
                  >
                    <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                {success && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{success}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting || isVerifying}
                  className="mt-2 h-12 w-full border-blue-950 bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-xl transition hover:opacity-95 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                      Preparing secure checkout…
                    </>
                  ) : isVerifying ? (
                    <>
                      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                      Verifying payment…
                    </>
                  ) : (
                    <>
                      Continue to payment
                      <CreditCard className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>

                <p className="text-center text-xs leading-5 text-slate-500">
                  You’ll be redirected to Paystack to complete
                  your payment. Your wallet should only be credited
                  after the server verifies it.
                </p>
              </form>
            </CardContent>
          </Card>

          <aside className="space-y-5">
            <Card className="rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <CardHeader className="pb-3">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-950">
                  <LockKeyhole className="h-5 w-5" />
                </div>

                <CardTitle className="text-lg">
                  Your payment, protected
                </CardTitle>

                <CardDescription className="leading-6">
                  Your card or bank details are entered on the
                  payment provider’s secure checkout—not in this form.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 pb-6">
                <div className="flex gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Secure payment flow
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Checkout is handled by Paystack.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Payment verification
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Finova checks the payment before showing it
                      as complete.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-0 bg-[#E9EEF8] shadow-none">
              <CardContent className="flex gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-950 shadow-sm">
                  <Zap className="h-5 w-5" />
                </div>

                <div>
                  <p className="font-semibold text-slate-900">
                    Quick tip
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Start with a small top-up while testing.
                    Confirm the transaction appears in your Finova
                    wallet before testing larger amounts.
                  </p>
                </div>
              </CardContent>
            </Card>

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="w-full rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-white hover:text-slate-900"
            >
              Back to dashboard
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
