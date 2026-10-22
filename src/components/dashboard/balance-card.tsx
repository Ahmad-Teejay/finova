
"use client";

import { useState } from "react";
import { Copy, Eye, EyeOff, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

interface BalanceCardProps {
  balance: number;
  accountNumber: string;
  fullName: string;
}

export default function BalanceCard({
  balance,
  accountNumber,
  fullName,
}: BalanceCardProps) {
  const [showBalance, setShowBalance] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      toast.success("Account number copied");
    } catch (error) {
      console.error("Copy error:", error);
      toast.error("Failed to copy account number");
    }
  };

  return (
    <Card className="overflow-hidden rounded-2xl border border-blue-950 bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-white shadow-xl">
      <CardContent className="p-5 sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-200/80">
              Finova Wallet
            </p>

            <p className="mt-2 truncate text-sm font-semibold text-white sm:text-base">
              {fullName}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-3 py-2">
            <span className="text-sm font-bold tracking-wider">F</span>
            <span className="ml-1.5 text-xs font-medium text-blue-100">
              FINOVA
            </span>
          </div>
        </div>

        {/* Balance */}
        <div className="mt-8">
          <div className="flex items-center gap-2">
            <p className="text-sm text-blue-100/80">
              Available balance
            </p>

            <button
              type="button"
              onClick={() => setShowBalance((previous) => !previous)}
              className="rounded-md p-1 text-blue-100/80 transition hover:bg-white/10 hover:text-white"
              aria-label={showBalance ? "Hide balance" : "Show balance"}
            >
              {showBalance ? (
                <Eye size={16} />
              ) : (
                <EyeOff size={16} />
              )}
            </button>
          </div>

          <p className="mt-2 wrap-break-word font-sans text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
            {showBalance
              ? `₦${balance.toLocaleString("en-NG", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`
              : "₦ ••••••"}
          </p>
        </div>

        {/* Account number */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/6 p-3 sm:p-4">
          <div className="min-w-0">
            <p className="text-xs text-blue-100/70">
              Finova account number
            </p>

            <p className="mt-1 break-all font-mono text-base font-semibold tracking-wider text-white sm:text-lg">
              {accountNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/20"
            aria-label="Copy account number"
          >
            <Copy size={14} />
            Copy
          </button>
        </div>

        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link
            href="/dashboard/add-money"
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 text-sm font-semibold text-[#071A3D] transition hover:bg-blue-50"
          >
            <ArrowDownLeft size={17} />
            Add Money
          </Link>

          <Link
            href="/dashboard/send-money"
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <ArrowUpRight size={17} />
            Send Money
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
