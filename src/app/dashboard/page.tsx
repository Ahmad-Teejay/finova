
import { connect } from "@/dbConfig/dbConfig";
import Wallet from "@/models/walletModel";
import { getCurrentUser } from "@/helpers/auth";
import { redirect } from "next/navigation";

import DashboardHeader from "@/components/dashboard/dashboard-header";
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import BalanceCard from "@/components/dashboard/balance-card";
import RecentTransactions from "@/components/dashboard/recent-transactions";

import Transaction from "@/models/transactionModel";
import User from "@/models/userModel";

import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Wallet as WalletIcon,
} from "lucide-react";

const quickActions = [
  {
    label: "Add Money",
    description: "Fund your wallet",
    href: "/dashboard/add-money",
    icon: ArrowDownLeft,
    iconStyle: "bg-blue-50 text-blue-700",
  },
  {
    label: "Send Money",
    description: "Transfer funds",
    href: "/dashboard/send-money",
    icon: ArrowLeftRight,
    iconStyle: "bg-violet-50 text-violet-700",
  },
  {
    label: "Withdraw",
    description: "Move money out",
    href: "/dashboard/withdraw",
    icon: ArrowUpRight,
    iconStyle: "bg-emerald-50 text-emerald-700",
  },
];

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  await connect();

  // Get the logged-in user's profile.
  const userProfile = await User.findById(user.userId).select(
    "username email phone accountNumber fullName"
  );

  if (!userProfile) {
    redirect("/login");
  }

  // Get the user's wallet.
  const wallet = await Wallet.findOne({
    user: user.userId,
  });

  if (!wallet) {
    throw new Error("Wallet not found");
  }

  // Fetch only the latest 10 transactions.
  const transactions = await Transaction.find({
    user: user.userId,
  })
    .sort({ createdAt: -1 })
    .limit(10)
    .lean();

  const displayName =
    userProfile.fullName?.trim() ||
    userProfile.username ||
    userProfile.email.split("@")[0];

  const firstName = displayName.split(" ")[0];

  // Convert MongoDB documents into serializable data.
  const recentTransactions = transactions.map((transaction) => ({
    _id: transaction._id.toString(),
    type: transaction.type,
    category: transaction.category,
    amount: transaction.amount,
    description: transaction.description,
    status: transaction.status,
    reference: transaction.reference,
    createdAt: new Date(transaction.createdAt).toISOString(),
  }));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Dashboard header */}
      <DashboardHeader username={userProfile.email} />

      <div className="flex min-h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main dashboard */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto max-w-375 space-y-7">
            {/* Welcome section */}
            <section className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-700">
                  <Sparkles size={16} />
                  <span>Your financial space</span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Welcome back, {firstName}!
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
                  Here&apos;s an overview of your wallet and recent activity.
                </p>
              </div>

              <Link
                href="/dashboard/security"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                <ShieldCheck size={17} />
                <span>Account security</span>
                <ChevronRight size={15} />
              </Link>
            </section>

            {/* Main dashboard grid */}
            <div className="grid min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.5fr)]">
              {/* Left column: wallet and actions */}
              <div className="min-w-0 space-y-6">
                {/* Balance card */}
                <section>
                  <div className="mb-3 flex items-center gap-2">
                    <WalletIcon
                      size={18}
                      className="text-blue-700"
                    />
                    <h2 className="text-base font-semibold text-slate-900">
                      My Wallet
                    </h2>
                  </div>

                  <BalanceCard
                    balance={wallet.balance}
                    accountNumber={userProfile.accountNumber}
                    fullName={userProfile.fullName}
                  />
                </section>

                {/* Quick actions */}
                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                  <div className="mb-5">
                    <h2 className="text-base font-bold text-slate-900">
                      Quick Actions
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      What would you like to do today?
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {quickActions.map((action) => {
                      const Icon = action.icon;

                      return (
                        <Link
                          key={action.href}
                          href={action.href}
                          className="group flex min-w-0 flex-col items-center rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-center transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/60 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:p-4"
                        >
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl transition group-hover:scale-105 ${action.iconStyle}`}
                          >
                            <Icon size={20} />
                          </div>

                          <span className="mt-3 text-xs font-semibold leading-5 text-slate-800 group-hover:text-blue-700 sm:text-sm">
                            {action.label}
                          </span>

                          <span className="mt-1 hidden text-[11px] leading-4 text-slate-400 sm:block">
                            {action.description}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </section>

                {/* Security reminder */}
                <section className="rounded-2xl border border-blue-100 bg-linear-to-br from-blue-50 to-white p-5">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-blue-100 p-2.5 text-blue-700">
                      <ShieldCheck size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-900">
                        Keep your wallet protected
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        Never share your transaction PIN or password.
                        Review your security settings regularly.
                      </p>

                      <Link
                        href="/dashboard/security"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900"
                      >
                        Review security
                        <ChevronRight size={16} />
                      </Link>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right column: recent transactions */}
              <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
                <RecentTransactions
                  transactions={recentTransactions}
                />
              </section>
            </div>

            {/* Footer */}
            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400">
              <p>Finova · Your money, your future.</p>
              <p>Manage your money with care.</p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
