
"use client";

import { useRef, useState } from "react";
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
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CircleDollarSign,
  LockKeyhole,
  ShieldCheck,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

export default function SendMoneyPage() {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();

  const [accountNumber, setAccountNumber] = useState("");

  const [recipient, setRecipient] = useState<{
    fullName: string;
    accountNumber: string;
  } | null>(null);

  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupMessage, setLookupMessage] = useState("");

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pin, setPin] = useState("");
  const [pinLoading, setPinLoading] = useState(false);

  const [pinLocked, setPinLocked] = useState(false);
  const [pinLockMessage, setPinLockMessage] = useState("");

  const pinRefs = useRef<(HTMLInputElement | null)[]>([]);

  const formatNaira = (value: number) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(value);

  const handleAccountNumberChange = async (value: string) => {
    const cleanedValue = value.replace(/\D/g, "").slice(0, 10);

    setAccountNumber(cleanedValue);
    setRecipient(null);
    setLookupMessage("");
    setError("");

    if (cleanedValue.length > 0 && cleanedValue.length < 10) {
      setLookupMessage("Enter all 10 digits to find the recipient.");
      return;
    }

    if (cleanedValue.length === 0) return;

    try {
      setLookupLoading(true);

      const response = await fetch(
        `/api/users/lookup?accountNumber=${cleanedValue}`
      );

      const data = await response.json();

      if (!response.ok) {
        setLookupMessage(data.message || "Account not found.");
        return;
      }

      setRecipient(data.recipient);
      setLookupMessage("");
    } catch (error) {
      console.error("Account lookup error:", error);
      setLookupMessage("Unable to verify this account. Try again.");
    } finally {
      setLookupLoading(false);
    }
  };

  const handlePinChange = (index: number, value: string) => {
    const digits = value.replace(/\D/g, "");

    if (digits.length > 1) {
      const pastedPin = digits.slice(0, 4);
      setPin(pastedPin);

      const focusIndex = Math.min(pastedPin.length, 3);

      setTimeout(() => {
        pinRefs.current[focusIndex]?.focus();
      }, 0);

      return;
    }

    const digit = digits.slice(-1);
    const pinArray = pin.padEnd(4, " ").split("");

    pinArray[index] = digit || " ";

    const newPin = pinArray.join("").trimEnd();
    setPin(newPin);

    if (digit && index < 3) {
      pinRefs.current[index + 1]?.focus();
    }
  };

  const handlePinKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Backspace" && !pin[index] && index > 0) {
      pinRefs.current[index - 1]?.focus();
    }
  };

  const closeConfirmModal = () => {
    if (pinLoading) return;

    setShowConfirmModal(false);
    setPin("");
    setError("");
  };

  const openConfirmModal = () => {
    setError("");

    if (pinLocked) {
      toast.error(
        pinLockMessage || "Transaction PIN is currently locked."
      );
      return;
    }

    if (lookupLoading || !recipient) {
      setError("Please enter a valid recipient account number.");
      return;
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter an amount greater than zero.");
      return;
    }

    setPin("");
    setShowConfirmModal(true);

    setTimeout(() => pinRefs.current[0]?.focus(), 100);
  };

  const handleConfirmTransfer = async () => {
    setError("");
    setSuccess("");

    const numericAmount = Number(amount);

    if (!recipient) {
      setError("Please enter a valid recipient account number.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      toast.error("Enter a valid transfer amount.");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      toast.error("Enter your 4-digit transaction PIN.");
      return;
    }

    try {
      setPinLoading(true);

      const response = await fetch("/api/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient: recipient.accountNumber,
          amount: numericAmount,
          pin,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 403) {
          setPinLocked(true);
          setPinLockMessage(
            data.message || "Your transaction PIN is temporarily locked."
          );

          toast.error(
            data.message || "Transaction PIN is locked.",
            { duration: 5000 }
          );

          setPin("");
          setShowConfirmModal(false);
          return;
        }

        toast.error(data.message || "Transfer failed.");
        setPin("");
        return;
      }

      toast.success("Money sent successfully.");
      setSuccess("Your transfer was completed successfully.");

      setShowConfirmModal(false);
      setPin("");
      setRecipient(null);
      setAccountNumber("");
      setAmount("");

      setTimeout(() => router.push("/dashboard"), 1000);
    } catch (error) {
      console.error("Transfer error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPinLoading(false);
    }
  };

  const numericAmount = Number(amount);
  const hasValidAmount =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0;

  return (
    <>
      <main className="min-h-screen bg-[#F4F7FB] px-4 py-6 text-slate-900 sm:px-6 sm:py-10">
        <div className="mx-auto w-full max-w-5xl">
          {/* Page header */}
          <div className="mb-8">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#071A3D]"
            >
              <ArrowLeft size={16} />
              Back to dashboard
            </button>

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#0B2855]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#071A3D] text-white">
                    <Wallet size={18} />
                  </div>
                  FINOVA TRANSFERS
                </div>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Send money
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                  Transfer money securely to another Finova account in just a
                  few steps.
                </p>
              </div>

              <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
                <ShieldCheck size={17} />
                Secure transfer
              </div>
            </div>
          </div>

          {/* Main layout */}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="space-y-6">
              {/* Transfer form */}
              <Card className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm">
                <CardHeader className="border-b border-slate-100 px-5 py-5 sm:px-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0B2855]">
                      <ArrowRight size={21} />
                    </div>

                    <div>
                      <CardTitle className="text-lg">
                        Transfer details
                      </CardTitle>
                      <CardDescription className="mt-1">
                        Enter the recipient and the amount.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-7 p-5 sm:p-7">
                  {/* Recipient account */}
                  <div className="space-y-3">
                    <Label
                      htmlFor="accountNumber"
                      className="text-sm font-semibold text-slate-700"
                    >
                      Recipient account number
                    </Label>

                    <div className="relative">
                      <UserRound
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Input
                        id="accountNumber"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={10}
                        placeholder="Enter 10-digit account number"
                        value={accountNumber}
                        onChange={(e) =>
                          handleAccountNumberChange(e.target.value)
                        }
                        className="h-12 rounded-xl border-slate-200 bg-white pl-11 pr-4 text-base tracking-wide focus-visible:ring-[#0B2855]"
                      />
                    </div>

                    <div aria-live="polite">
                      {lookupLoading && (
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-[#0B2855]" />
                          Verifying account details...
                        </div>
                      )}

                      {!lookupLoading && lookupMessage && !recipient && (
                        <p
                          className={`text-sm ${
                            accountNumber.length === 10
                              ? "text-red-600"
                              : "text-slate-500"
                          }`}
                        >
                          {lookupMessage}
                        </p>
                      )}
                    </div>

                    {recipient && (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                              <UserRound size={21} />
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs font-medium uppercase tracking-wide text-emerald-800">
                                Recipient verified
                              </p>

                              <p className="mt-1 wrap-break-word  font-semibold text-slate-900">
                                {recipient.fullName}
                              </p>

                              <p className="mt-0.5 text-sm text-slate-500">
                                {recipient.accountNumber}
                              </p>
                            </div>
                          </div>

                          <CheckCircle2
                            size={21}
                            className="shrink-0 text-emerald-600"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Amount */}
                  <div className="space-y-3">
                    <Label
                      htmlFor="amount"
                      className="text-sm font-semibold text-slate-700"
                    >
                      Amount to send
                    </Label>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                      <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                        Transfer amount · NGN
                      </p>

                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-semibold text-slate-400">
                          ₦
                        </span>

                        <Input
                          id="amount"
                          type="number"
                          inputMode="decimal"
                          min="0.01"
                          step="0.01"
                          placeholder="0.00"
                          value={amount}
                          onChange={(e) => {
                            setAmount(e.target.value);
                            setError("");
                            setSuccess("");
                          }}
                          className="h-12 border-0 bg-transparent p-0 text-3xl font-bold tracking-tight shadow-none focus-visible:ring-0 sm:text-4xl"
                        />
                      </div>

                      <div className="mt-4 border-t border-slate-200 pt-3">
                        <div className="flex items-center justify-between gap-3 text-sm">
                          <span className="text-slate-500">
                            Transfer amount
                          </span>
                          <span className="font-semibold text-slate-800">
                            {hasValidAmount
                              ? formatNaira(numericAmount)
                              : "₦0.00"}
                          </span>
                        </div>

                        <p className="mt-2 text-xs leading-5 text-slate-400">
                          Check the amount and recipient carefully before
                          authorizing your transfer.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Error and success */}
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  {success && (
                    <div
                      role="status"
                      className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
                    >
                      <CheckCircle2 size={18} />
                      {success}
                    </div>
                  )}

                  {/* Submit */}
                  <Button
                    type="button"
                    onClick={openConfirmModal}
                    disabled={
                      !recipient ||
                      !hasValidAmount ||
                      lookupLoading ||
                      pinLocked
                    }
                    className="h-12 w-full border-blue-950 bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-xl transition hover:opacity-95 disabled:opacity-50"
                  >
                    {pinLocked ? (
                      <>
                        <LockKeyhole size={17} className="mr-2" />
                        Transaction PIN locked
                      </>
                    ) : (
                      <>
                        Continue to confirmation
                        <ArrowRight size={17} className="ml-2" />
                      </>
                    )}
                  </Button>

                  <div className="flex items-start gap-2 text-xs leading-5 text-slate-400">
                    <ShieldCheck
                      size={15}
                      className="mt-0.5 shrink-0 text-slate-500"
                    />
                    Your transfer requires your transaction PIN before it can
                    be authorized.
                  </div>
                </CardContent>
              </Card>

              {/* PIN lock notice */}
              {pinLocked && (
                <div
                  role="alert"
                  className="rounded-2xl border border-red-200 bg-red-50 p-4"
                >
                  <div className="flex items-start gap-3">
                    <LockKeyhole
                      size={20}
                      className="mt-0.5 text-red-600"
                    />

                    <div>
                      <p className="font-semibold text-red-800">
                        Transaction PIN temporarily locked
                      </p>
                      <p className="mt-1 text-sm leading-6 text-red-700">
                        {pinLockMessage}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              <Card className="overflow-hidden rounded-2xl border-0 bg-[#071A3D] text-white shadow-sm">
                <CardContent className="p-5 sm:p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <ShieldCheck size={23} />
                  </div>

                  <h2 className="mt-5 text-lg font-semibold">
                    Transfer with confidence
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Verify the recipient before sending money. Transfers to
                    the wrong account may be difficult to reverse.
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-white/15 pt-4 text-sm text-slate-200">
                    <LockKeyhole size={16} />
                    PIN-protected authorization
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-slate-200 bg-white shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">
                    How it works
                  </CardTitle>
                  <CardDescription>
                    Three simple steps to send money.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5 pb-6">
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#071A3D] text-sm font-semibold text-white">
                      1
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Find recipient
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Enter the recipient&apos;s Finova account number.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#071A3D] text-sm font-semibold text-white">
                      2
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Review transfer
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Check the recipient name and amount.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#071A3D] text-sm font-semibold text-white">
                      3
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Authorize securely
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Enter your transaction PIN to complete the transfer.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex items-start gap-3 px-1 text-xs leading-5 text-slate-500">
                <CircleDollarSign
                  size={18}
                  className="mt-0.5 shrink-0 text-[#0B2855]"
                />
                <p>
                  Only send money to a recipient whose account details you
                  have checked.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Confirmation modal */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#071A3D]/65 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeConfirmModal();
          }}
        >
          <div
            className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-transfer-title"
          >
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0B2855]">
                  <LockKeyhole size={21} />
                </div>

                <h2
                  id="confirm-transfer-title"
                  className="text-xl font-bold tracking-tight text-slate-900"
                >
                  Review and confirm
                </h2>

                <p className="mt-1 text-sm leading-5 text-slate-500">
                  Make sure everything is correct before authorizing.
                </p>
              </div>

              <button
                type="button"
                onClick={closeConfirmModal}
                disabled={pinLoading}
                aria-label="Close confirmation"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
              >
                <X size={19} />
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                You are sending
              </p>

              <p className="mt-2 wrap-break-word text-3xl font-bold tracking-tight text-[#071A3D] sm:text-4xl">
                {formatNaira(numericAmount)}
              </p>

              <div className="my-4 border-t border-slate-200" />

              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                To recipient
              </p>

              <div className="mt-2 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0B2855] shadow-sm">
                  <UserRound size={19} />
                </div>

                <div className="min-w-0">
                  <p className="wrap-break-word  font-semibold text-slate-900">
                    {recipient?.fullName}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {recipient?.accountNumber}
                  </p>
                </div>

                <Check
                  size={18}
                  className="ml-auto shrink-0 text-emerald-600"
                />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div>
                <Label className="text-sm font-semibold text-slate-800">
                  Transaction PIN
                </Label>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your 4-digit PIN to authorize this transfer.
                </p>
              </div>

              <div className="flex justify-center gap-3 py-2">
                {[0, 1, 2, 3].map((index) => (
                  <Input
                    key={index}
                    ref={(element) => {
                      pinRefs.current[index] = element;
                    }}
                    type="password"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={1}
                    value={pin[index] || ""}
                    onChange={(e) => handlePinChange(index, e.target.value)}
                    onKeyDown={(e) => handlePinKeyDown(index, e)}
                    className="h-14 w-14 rounded-xl border-slate-200 text-center text-xl font-semibold focus-visible:ring-[#0B2855] sm:h-16 sm:w-16"
                    aria-label={`PIN digit ${index + 1}`}
                  />
                ))}
              </div>

              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <LockKeyhole size={13} />
                Your PIN is used to authorize this transfer.
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={closeConfirmModal}
                disabled={pinLoading}
                className="h-11 flex-1 rounded-xl border-slate-200"
              >
                Cancel
              </Button>

              <Button
                type="button"
                onClick={handleConfirmTransfer}
                disabled={pin.length !== 4 || pinLoading}
                className="h-11 flex-1 rounded-xl border-blue-950 bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-xl disabled:opacity-50"
              >
                {pinLoading ? (
                  "Confirming..."
                ) : (
                  <>
                    Confirm transfer
                    <ArrowRight size={16} className="ml-2" />
                  </>
                )}
              </Button>
            </div>

            <p className="mt-4 text-center text-xs leading-5 text-slate-400">
              Please verify the recipient and amount before confirming.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
