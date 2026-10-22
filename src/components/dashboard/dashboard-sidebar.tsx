
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  ChevronRight,
  CircleHelp,
  CreditCard,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Wallet,
  History,
  Sparkles,
} from "lucide-react";

const mainLinks = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Wallet",
    href: "/dashboard/wallet",
    icon: Wallet,
  },
  {
    label: "Transactions",
    href: "/dashboard/transactions",
    icon: History,
  },
];

const moneyLinks = [
  {
    label: "Add Money",
    href: "/dashboard/add-money",
    icon: ArrowDownLeft,
  },
  {
    label: "Send Money",
    href: "/dashboard/send-money",
    icon: ArrowLeftRight,
  },
  {
    label: "Withdraw",
    href: "/dashboard/withdraw",
    icon: ArrowUpRight,
  },
];

const accountLinks = [
  {
    label: "Profile",
    href: "/dashboard/profile",
    icon: CreditCard,
  },
  {
    label: "Security",
    href: "/dashboard/security",
    icon: ShieldCheck,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

type SidebarLink = {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
};

function NavigationGroup({
  title,
  links,
  pathname,
}: {
  title: string;
  links: SidebarLink[];
  pathname: string;
}) {
  return (
    <div className="space-y-2">
      <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-200/50">
        {title}
      </p>

      <nav className="space-y-1">
        {links.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-blue-500/20 text-white shadow-sm ring-1 ring-blue-300/20"
                  : "text-slate-300 hover:bg-white/[0.07] hover:text-white"
              }`}
            >
              {isActive && (
                <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-sky-400" />
              )}

              <Icon
                size={19}
                strokeWidth={isActive ? 2.3 : 1.8}
                className={`shrink-0 transition-colors ${
                  isActive
                    ? "text-sky-300"
                    : "text-slate-400 group-hover:text-sky-200"
                }`}
              />

              <span className="flex-1">{item.label}</span>

              {isActive && (
                <ChevronRight
                  size={15}
                  className="text-sky-300"
                />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-linear-to-b from-[#071A3D] via-[#0B2855] to-[#06142E] text-white md:flex">
      {/* Brand */}
      <Link
        href="/dashboard"
        className="flex items-center gap-3 border-b border-white/10 px-6 py-7"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-sky-400 to-blue-600 shadow-lg shadow-blue-950/30">
          <span className="text-xl font-black text-white">F</span>
        </div>

        <div>
          <span className="text-xl font-bold tracking-tight">
            Finova
          </span>
          <p className="mt-0.5 text-[10px] font-medium tracking-[0.15em] text-blue-200/60">
            YOUR MONEY. YOUR FUTURE.
          </p>
        </div>
      </Link>

      {/* Navigation */}
      <div className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
        <NavigationGroup
          title="Overview"
          links={mainLinks}
          pathname={pathname}
        />

        <NavigationGroup
          title="Money"
          links={moneyLinks}
          pathname={pathname}
        />

        <NavigationGroup
          title="Account"
          links={accountLinks}
          pathname={pathname}
        />
      </div>

      {/* Bottom support card */}
      <div className="mt-auto p-4">
        <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/15 text-sky-300">
            <Sparkles size={19} />
          </div>

          <p className="text-sm font-semibold text-white">
            Banking made simpler
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-400">
            Manage your money and keep track of your activity in one place.
          </p>

          <Link
            href="/dashboard/security"
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-sky-300 transition hover:text-white"
          >
            <ShieldCheck size={14} />
            Protect your account
            <ChevronRight size={13} />
          </Link>
        </div>

        <div className="mt-4 flex items-center gap-2 px-2 pb-2 text-xs text-slate-500">
          <CircleHelp size={15} />
          <span>Finova · Secure wallet</span>
        </div>
      </div>
    </aside>
  );
}
