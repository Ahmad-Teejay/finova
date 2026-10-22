
"use client";

import {
  useEffect,
  useState,
  useRef,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import {
  ArrowDownToLine,
  Building2,
  CheckCircle2,
  CircleAlert,
  Clock3,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
  Wallet,
  Banknote,
} from "lucide-react";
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

interface Bank {
  name: string;
  code: string;
}

const quickAmounts = [1000, 5000, 10000, 20000];

const formatNaira = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(value);

export default function WithdrawPage() {
  const [accountNumber, setAccountNumber] = useState("");
  const [bankName, setBankName] = useState("");
  const [bankCode, setBankCode] = useState("");
  const [amount, setAmount] = useState("");
  const [banks, setBanks] = useState<Bank[]>([]);
  const [accountName, setAccountName] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingBanks, setIsLoadingBanks] = useState(true);

  // Transaction PIN popup state
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pin, setPin] = useState("");
  const [pinLoading, setPinLoading] = useState(false);
  const [pinLocked, setPinLocked] = useState(false);
  const [pinLockMessage, setPinLockMessage] = useState("");

  // References to the four PIN input boxes
  const pinRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Load available banks
  useEffect(() => {
    let cancelled = false;

    const fetchBanks = async () => {
      try {
        const response = await fetch("/api/banks");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load banks");
        }

        if (!cancelled) {
          setBanks(Array.isArray(data.banks) ? data.banks : []);
        }
      } catch (fetchError) {
        console.error("Fetch banks error:", fetchError);

        if (!cancelled) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "Unable to load banks. Please refresh and try again."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingBanks(false);
        }
      }
    };

    void fetchBanks();

    return () => {
      cancelled = true;
    };
  }, []);

  // Remove duplicate bank entries
  const uniqueBanks = Array.from(
    new Map(
      banks
        .filter((bank) => bank?.code && bank?.name)
        .map((bank) => [`${bank.code}-${bank.name}`, bank])
    ).values()
  );

  // Verify the destination bank account
  const verifyAccount = async (
    currentAccountNumber: string,
    currentBankCode: string
  ) => {
    setError("");
    setNotice("");
    setAccountName("");

    if (!currentBankCode) {
      setError("Please select your bank first.");
      return;
    }

    if (currentAccountNumber.length !== 10) {
      setError("Your account number must contain 10 digits.");
      return;
    }

    setIsVerifying(true);

    try {
      const params = new URLSearchParams({
        accountNumber: currentAccountNumber,
        bankCode: currentBankCode,
      });

      const response = await fetch(
        `/api/banks/resolve?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to verify this account.");
        return;
      }

      if (
        typeof data.accountName !== "string" ||
        !data.accountName.trim()
      ) {
        setError("We couldn't confirm the account name. Please try again.");
        return;
      }

      setAccountName(data.accountName);
      setNotice("Bank account verified successfully.");
    } catch (verificationError) {
      console.error("Account verification error:", verificationError);
      setError("Unable to verify the account. Check your connection.");
    } finally {
      setIsVerifying(false);
    }
  };

  // Handle account number input and verify automatically
  const handleAccountNumberChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 10);

    setAccountNumber(value);
    setAccountName("");
    setError("");
    setNotice("");

    if (value.length === 10 && bankCode) {
      void verifyAccount(value, bankCode);
    }
  };

  // Handle bank selection
  const handleBankChange = (
    event: ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedBankCode = event.target.value;

    const selectedBank = uniqueBanks.find(
      (bank) => bank.code === selectedBankCode
    );

    setBankCode(selectedBankCode);
    setBankName(selectedBank?.name || "");
    setAccountName("");
    setError("");
    setNotice("");

    if (accountNumber.length === 10 && selectedBankCode) {
      void verifyAccount(accountNumber, selectedBankCode);
    }
  };

  // Handle typing or pasting a four-digit PIN
  const handlePinChange = (index: number, value: string) => {
    setError("");

    const digits = value.replace(/\D/g, "");

    // Allow pasting the complete PIN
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

    // Automatically focus the next box
    if (digit && index < 3) {
      pinRefs.current[index + 1]?.focus();
    }
  };

  // Move to the previous box when pressing Backspace
  const handlePinKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      event.key === "Backspace" &&
      !pin[index] &&
      index > 0
    ) {
      pinRefs.current[index - 1]?.focus();
    }
  };

  // Validate withdrawal details before opening the popup
  const openConfirmModal = () => {
    setError("");
    setNotice("");

    if (pinLocked) {
      setError(
        pinLockMessage ||
          "Your transaction PIN is temporarily locked."
      );
      return;
    }

    if (isVerifying) {
      setError("Please wait for account verification to finish.");
      return;
    }

    if (accountNumber.length !== 10) {
      setError("Enter a valid 10-digit bank account number.");
      return;
    }

    if (!bankCode || !bankName) {
      setError("Please select your bank.");
      return;
    }

    if (!accountName) {
      setError(
        "Please verify your bank account before withdrawing."
      );
      return;
    }

    const numericAmount = Number(amount);

    if (
      !amount.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setError("Please enter a valid withdrawal amount.");
      return;
    }

    if (numericAmount < 100) {
      setError("The minimum withdrawal amount is ₦100.");
      return;
    }

    setPin("");
    setShowConfirmModal(true);

    // Focus the first PIN input after opening the popup
    setTimeout(() => {
      pinRefs.current[0]?.focus();
    }, 100);
  };

  // Close the popup and clear the entered PIN
  const closeConfirmModal = () => {
    if (pinLoading) return;

    setShowConfirmModal(false);
    setPin("");
    setError("");
  };

  // Submit withdrawal after the user confirms with their PIN
  const handleConfirmWithdrawal = async () => {
    setError("");

    if (!/^\d{4}$/.test(pin)) {
      setError("Enter your 4-digit transaction PIN.");
      return;
    }

    if (pinLocked) {
      setError(
        pinLockMessage ||
          "Your transaction PIN is temporarily locked."
      );
      return;
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount < 100) {
      setError("Enter a valid withdrawal amount of at least ₦100.");
      return;
    }

    setPinLoading(true);
    setIsLoading(true);

    try {
      const idempotencyKey = window.crypto.randomUUID();

      const response = await fetch("/api/withdraw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accountNumber,
          accountName,
          bankName,
          bankCode,
          amount: numericAmount,
          pin,
          idempotencyKey,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const message =
          data.message || "Withdrawal failed. Please try again.";

        // Handle a locked PIN if the API responds with HTTP 403
        if (response.status === 403) {
          setPinLocked(true);
          setPinLockMessage(message);
          setShowConfirmModal(false);
        }

        setPin("");
        setError(message);

        return;
      }

      // Withdrawal request succeeded
      setNotice(
        data.message ||
          "Your withdrawal request was submitted successfully."
      );

      setShowConfirmModal(false);
      setPin("");

      setAccountNumber("");
      setBankName("");
      setBankCode("");
      setAccountName("");
      setAmount("");
    } catch (withdrawError) {
      console.error("Withdrawal error:", withdrawError);

      setError("Something went wrong. Please try again.");
    } finally {
      setPinLoading(false);
      setIsLoading(false);
    }
  };

  // Calculate amount and button readiness
  const numericAmount = Number(amount);

  const validAmount =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount >= 100;

  const canWithdraw =
    accountNumber.length === 10 &&
    Boolean(bankCode && bankName && accountName) &&
    validAmount;

  return (
    <>
      <main className="min-h-screen bg-[#F4F7FB] px-4 py-8 text-slate-900 sm:px-6 lg:py-12">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-900/70">
                Finova wallet
              </p>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Withdraw money
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                Send funds from your Finova wallet to your Nigerian bank
                account.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm">
              <ShieldCheck className="h-4 w-4" />
              Secure withdrawal
            </div>
          </header>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.8fr)]">
            <Card className="overflow-hidden rounded-3xl border-0 bg-white shadow-[0_18px_60px_-35px_rgba(15,35,75,0.3)]">
              <div className="bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] px-6 py-7 text-white sm:px-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                      <ArrowDownToLine className="h-5 w-5" />
                    </div>

                    <p className="text-sm font-medium text-blue-100/80">
                      Bank transfer
                    </p>

                    <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                      Withdraw to your bank
                    </h2>
                  </div>

                  <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                    <Building2 className="h-5 w-5" />
                  </div>
                </div>

                <p className="mt-5 max-w-md text-sm leading-6 text-blue-100/75">
                  Enter your bank details, confirm the account holder, and
                  choose how much you want to withdraw.
                </p>
              </div>

              <CardContent className="space-y-6 p-6 sm:p-8">
                <div className="space-y-2">
                  <Label htmlFor="bank" className="font-semibold text-slate-800">
                    Destination bank
                  </Label>

                  <select
                    id="bank"
                    value={bankCode}
                    onChange={handleBankChange}
                    disabled={isLoadingBanks || isLoading}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/10 disabled:cursor-not-allowed disabled:bg-slate-50"
                  >
                    <option value="">
                      {isLoadingBanks ? "Loading banks..." : "Select your bank"}
                    </option>

                    {uniqueBanks.map((bank) => (
                      <option
                        key={`${bank.code}-${bank.name}`}
                        value={bank.code}
                      >
                        {bank.name}
                      </option>
                    ))}
                  </select>

                  {!isLoadingBanks && uniqueBanks.length === 0 && (
                    <p className="text-xs text-amber-700">
                      No banks are available. Please try again later.
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="accountNumber"
                    className="font-semibold text-slate-800"
                  >
                    Account number
                  </Label>

                  <Input
                    id="accountNumber"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={10}
                    placeholder="Enter 10-digit account number"
                    value={accountNumber}
                    onChange={handleAccountNumberChange}
                    disabled={isLoading}
                    className="h-12 rounded-xl border-slate-200 shadow-none focus-visible:ring-blue-900"
                  />

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Use the account you want to receive funds in.</span>
                    <span className="tabular-nums">
                      {accountNumber.length}/10
                    </span>
                  </div>
                </div>

                {isVerifying && (
                  <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
                    <LoaderCircle className="h-5 w-5 animate-spin" />
                    Checking account details…
                  </div>
                )}

                {accountName && !isVerifying && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-emerald-800">
                          Verified account holder
                        </p>

                        <p className="mt-1 wrap-break-word font-semibold text-slate-900">
                          {accountName}
                        </p>

                        <p className="mt-1 text-xs text-slate-600">
                          {bankName} ···· {accountNumber.slice(-4)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <Label
                    htmlFor="amount"
                    className="font-semibold text-slate-800"
                  >
                    Withdrawal amount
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
                        setNotice("");
                      }}
                      disabled={isLoading}
                      className="h-14 rounded-2xl border-slate-200 pl-10 text-lg font-semibold shadow-none placeholder:text-slate-300 focus-visible:ring-blue-900"
                    />
                  </div>

                  <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-500">
                    <span>Minimum withdrawal: ₦100</span>

                    {validAmount && (
                      <span className="font-semibold text-slate-700">
                        {formatNaira(numericAmount)}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {quickAmounts.map((quickAmount) => {
                      const selected = amount === String(quickAmount);

                      return (
                        <button
                          key={quickAmount}
                          type="button"
                          disabled={isLoading}
                          onClick={() => {
                            setAmount(String(quickAmount));
                            setError("");
                            setNotice("");
                          }}
                          aria-pressed={selected}
                          className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                            selected
                              ? "border-blue-900 bg-blue-50 text-blue-950 ring-2 ring-blue-900/10"
                              : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-slate-50"
                          }`}
                        >
                          {formatNaira(quickAmount).replace("NGN", "₦")}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {error && !showConfirmModal && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
                  >
                    <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                {notice && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{notice}</p>
                  </div>
                )}

                <Button
                  type="button"
                  onClick={openConfirmModal}
                  disabled={
                    !canWithdraw ||
                    isLoading ||
                    isVerifying ||
                    isLoadingBanks
                  }
                  className="mt-2 h-12 w-full border-blue-950 bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-xl transition hover:opacity-95 disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                      Processing withdrawal…
                    </>
                  ) : (
                    <>
                      Withdraw funds
                      <ArrowDownToLine className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>

                <p className="text-center text-xs leading-5 text-slate-500">
                  Check the bank and account name carefully before confirming.
                  Processing time depends on your payment provider.
                </p>
              </CardContent>
            </Card>

            <aside className="space-y-5">
              <Card className="rounded-3xl border border-slate-200/80 bg-white shadow-sm">
                <CardHeader className="pb-3">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-950">
                    <Wallet className="h-5 w-5" />
                  </div>

                  <CardTitle className="text-lg">
                    Withdrawal summary
                  </CardTitle>

                  <CardDescription>
                    Review the details before submitting.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4 pb-6">
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="text-sm text-slate-500">Amount</span>
                    <span className="text-right font-bold text-slate-900">
                      {validAmount ? formatNaira(numericAmount) : "₦0.00"}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="text-sm text-slate-500">Bank</span>
                    <span className="max-w-[60%] wrap-break-word text-right text-sm font-semibold text-slate-800">
                      {bankName || "Not selected"}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <span className="text-sm text-slate-500">Account</span>
                    <span className="max-w-[60%] wrap-break-word text-right text-sm font-semibold text-slate-800">
                      {accountNumber.length === 10
                        ? `•••• ${accountNumber.slice(-4)}`
                        : "Not entered"}
                    </span>
                  </div>

                  <div
                    className={`flex items-center gap-2 rounded-xl p-3 text-xs font-medium ${
                      canWithdraw
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-slate-50 text-slate-500"
                    }`}
                  >
                    {canWithdraw ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <Clock3 className="h-4 w-4 shrink-0" />
                    )}

                    {canWithdraw
                      ? "Details are ready for submission"
                      : "Complete and verify your bank details"}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border border-slate-200/80 bg-white shadow-sm">
                <CardContent className="space-y-4 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-950">
                      <LockKeyhole className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="font-semibold text-slate-900">
                        Security first
                      </p>
                      <p className="text-xs text-slate-500">
                        Protect your funds
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      Verify the recipient account
                    </div>

                    <div className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      Review the amount before submitting
                    </div>

                    <div className="flex gap-3">
                      <Banknote className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      Check the transaction status after submission
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="rounded-2xl bg-[#E9EEF8] p-5">
                <p className="text-sm font-semibold text-slate-900">
                  Before you withdraw
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Make sure your Finova wallet has enough available funds.
                  If a request is pending, check its status before trying again.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Transaction PIN confirmation popup */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#071A3D]/65 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeConfirmModal();
            }
          }}
        >
          <div
            className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-withdrawal-title"
          >
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0B2855]">
                  <LockKeyhole className="h-5 w-5" />
                </div>

                <h2
                  id="confirm-withdrawal-title"
                  className="text-xl font-bold tracking-tight text-slate-900"
                >
                  Confirm withdrawal
                </h2>

                <p className="mt-1 text-sm leading-5 text-slate-500">
                  Review the bank details and enter your 4-digit transaction PIN.
                </p>
              </div>

              <button
                type="button"
                onClick={closeConfirmModal}
                disabled={pinLoading}
                aria-label="Close confirmation"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            {/* Withdrawal review */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                You are withdrawing
              </p>

              <p className="mt-2 wrap-break-word text-3xl font-bold tracking-tight text-[#071A3D] sm:text-4xl">
                {formatNaira(numericAmount)}
              </p>

              <div className="my-4 border-t border-slate-200" />

              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Destination bank
              </p>
              <p className="mt-1 wrap-break-word font-semibold text-slate-900">
                {bankName}
              </p>

              <p className="mt-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                Account holder
              </p>
              <p className="mt-1 wrap-break-word font-semibold text-slate-900">
                {accountName}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Account ending in {accountNumber.slice(-4)}
              </p>
            </div>

            {/* Four-digit PIN inputs */}
            <div className="mt-6">
              <p className="text-center text-sm font-semibold text-slate-800">
                Enter transaction PIN
              </p>

              <p className="mt-1 text-center text-xs text-slate-500">
                Your PIN is hidden for security.
              </p>

              <div
                className="mt-4 flex justify-center gap-3"
                onPaste={(event) => {
                  const pasted = event.clipboardData
                    .getData("text")
                    .replace(/\D/g, "")
                    .slice(0, 4);

                  if (pasted) {
                    event.preventDefault();
                    setPin(pasted);

                    setTimeout(() => {
                      pinRefs.current[Math.min(pasted.length, 3)]?.focus();
                    }, 0);
                  }
                }}
              >
                {[0, 1, 2, 3].map((index) => (
                  <Input
                    key={index}
                    ref={(element) => {
                      pinRefs.current[index] = element;
                    }}
                    type="password"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    value={pin[index] || ""}
                    onChange={(event) =>
                      handlePinChange(index, event.target.value)
                    }
                    onKeyDown={(event) =>
                      handlePinKeyDown(index, event)
                    }
                    disabled={pinLoading || pinLocked}
                    aria-label={`PIN digit ${index + 1}`}
                    className="h-14 w-12 rounded-xl border-slate-300 text-center text-xl font-bold focus-visible:ring-[#0B2855] sm:h-16 sm:w-14"
                  />
                ))}
              </div>
            </div>

            {/* Show PIN or withdrawal errors inside the popup */}
            {error && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Popup actions */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={closeConfirmModal}
                disabled={pinLoading}
                className="h-12 rounded-xl"
              >
                Cancel
              </Button>

              <Button
                type="button"
                onClick={handleConfirmWithdrawal}
                disabled={
                  pinLoading || pinLocked || pin.length !== 4
                }
                className="h-12 rounded-xl bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white hover:opacity-95 disabled:opacity-60"
              >
                {pinLoading ? (
                  <>
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    Confirm withdrawal
                    <ArrowDownToLine className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>

            <p className="mt-4 text-center text-xs leading-5 text-slate-500">
              Finova will verify your PIN securely before processing this withdrawal.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
