
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  ChevronDown,
  CircleAlert,
  Clock3,
  History,
  RefreshCcw,
  Smartphone,
  Wifi,
} from "lucide-react";

interface Transaction {
  _id: string;
  type: "credit" | "debit";
  category:
    | "deposit"
    | "transfer"
    | "withdrawal"
    | "airtime"
    | "data"
    | "bill";
  amount: number;
  description: string;
  status: "pending" | "success" | "failed" | "reversed";
  reference: string;
  createdAt: string;
}

interface RecentTransactionsProps {
  transactions: Transaction[];
}

type Filter = "all" | Transaction["category"];

const categoryLabels: Record<Transaction["category"], string> = {
  deposit: "Deposit",
  transfer: "Transfer",
  withdrawal: "Withdrawal",
  airtime: "Airtime",
  data: "Data",
  bill: "Bill",
};

const statusLabels: Record<Transaction["status"], string> = {
  pending: "Pending",
  success: "Successful",
  failed: "Failed",
  reversed: "Reversed",
};

const statusStyles: Record<Transaction["status"], string> = {
  pending: "bg-amber-50 text-amber-700 ring-amber-600/15",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  failed: "bg-red-50 text-red-700 ring-red-600/15",
  reversed: "bg-violet-50 text-violet-700 ring-violet-600/15",
};

const categoryIcons = {
  deposit: Banknote,
  transfer: ArrowUpRight,
  withdrawal: ArrowUpRight,
  airtime: Smartphone,
  data: Wifi,
  bill: RefreshCcw,
};

function formatAmount(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatTime(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Time unavailable";
  }

  return parsedDate.toLocaleTimeString("en-NG", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getDateGroup(date: string) {
  const transactionDate = new Date(date);

  if (Number.isNaN(transactionDate.getTime())) {
    return "Date unavailable";
  }

  const today = new Date();
  const yesterday = new Date();

  yesterday.setDate(today.getDate() - 1);

  if (transactionDate.toDateString() === today.toDateString()) {
    return "Today";
  }

  if (transactionDate.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  }

  return transactionDate.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const sortedTransactions = useMemo(
    () =>
      [...transactions].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      ),
    [transactions]
  );

  const filteredTransactions = useMemo(
    () =>
      filter === "all"
        ? sortedTransactions
        : sortedTransactions.filter(
            (transaction) => transaction.category === filter
          ),
    [filter, sortedTransactions]
  );

  const groupedTransactions = useMemo(() => {
    return filteredTransactions.reduce(
      (groups, transaction) => {
        const group = getDateGroup(transaction.createdAt);

        if (!groups[group]) {
          groups[group] = [];
        }

        groups[group].push(transaction);

        return groups;
      },
      {} as Record<string, Transaction[]>
    );
  }, [filteredTransactions]);

  const successfulCount = transactions.filter(
    (transaction) => transaction.status === "success"
  ).length;

  const pendingCount = transactions.filter(
    (transaction) => transaction.status === "pending"
  ).length;

  return (
    <section className="mt-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <History size={19} />
            </div>

            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Recent Transactions
            </h2>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Track your latest wallet activity.
          </p>
        </div>

        <Link
          href="/dashboard/transactions"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
        >
          See all
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Quick statistics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-slate-500">
            <History size={16} />
            <span className="text-xs font-medium">Total shown</span>
          </div>

          <p className="mt-2 text-xl font-bold text-slate-900">
            {transactions.length}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Available transactions
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-emerald-600">
            <Clock3 size={16} />
            <span className="text-xs font-medium">Successful</span>
          </div>

          <p className="mt-2 text-xl font-bold text-slate-900">
            {successfulCount}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {pendingCount} pending
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-700">
          Activity
          <span className="ml-2 font-normal text-slate-400">
            ({filteredTransactions.length})
          </span>
        </p>

        <div className="relative">
          <select
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value as Filter)
            }
            aria-label="Filter transactions by category"
            className="h-10 appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-10 text-sm font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
          >
            <option value="all">All categories</option>
            <option value="deposit">Deposits</option>
            <option value="transfer">Transfers</option>
            <option value="withdrawal">Withdrawals</option>
            <option value="airtime">Airtime</option>
            <option value="data">Data</option>
            <option value="bill">Bills</option>
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
        </div>
      </div>

      {/* Transaction list */}
      {filteredTransactions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            {transactions.length === 0 ? (
              <History size={25} />
            ) : (
              <CircleAlert size={25} />
            )}
          </div>

          <h3 className="mt-4 font-semibold text-slate-900">
            {transactions.length === 0
              ? "No transactions yet"
              : "No matching transactions"}
          </h3>

          <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
            {transactions.length === 0
              ? "Your deposits, transfers, and other wallet activity will appear here."
              : "Try selecting another category to find the transaction you're looking for."}
          </p>

          {filter !== "all" && (
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="mt-4 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              Clear filter
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedTransactions).map(
            ([dateGroup, groupTransactions]) => (
              <div key={dateGroup}>
                <div className="mb-3 flex items-center gap-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {dateGroup}
                  </h3>

                  <div className="h-px flex-1 bg-slate-200" />
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  {groupTransactions.map((transaction) => {
                    const isCredit = transaction.type === "credit";
                    const Icon = categoryIcons[transaction.category];

                    return (
                      <Link
                        key={transaction._id}
                        href={`/dashboard/transactions/${transaction._id}`}
                        className="group flex min-w-0 items-center gap-3 border-b border-slate-100 p-4 transition-colors last:border-b-0 hover:bg-slate-50/80 focus-visible:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:gap-4 sm:p-5"
                      >
                        {/* Category icon */}
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                            isCredit
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          <Icon size={20} strokeWidth={2} />
                        </div>

                        {/* Description and status */}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900 transition group-hover:text-blue-700">
                            {transaction.description || categoryLabels[transaction.category]}
                          </p>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="text-xs text-slate-500">
                              {categoryLabels[transaction.category]}
                            </span>

                            <span className="text-slate-300">·</span>

                            <span className="text-xs text-slate-500">
                              {formatTime(transaction.createdAt)}
                            </span>

                            <span
                              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${statusStyles[transaction.status]}`}
                            >
                              {statusLabels[transaction.status]}
                            </span>
                          </div>
                        </div>

                        {/* Amount */}
                        <div className="shrink-0 text-right">
                          <p
                            className={`text-sm font-bold tabular-nums sm:text-base ${
                              isCredit
                                ? "text-emerald-600"
                                : "text-slate-900"
                            }`}
                          >
                            {isCredit ? "+" : "−"}
                            {formatAmount(transaction.amount)}
                          </p>

                          <p className="mt-1 text-[10px] text-slate-400">
                            {isCredit ? "Money in" : "Money out"}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>
      )}
    </section>
  );
}
