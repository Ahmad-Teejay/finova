
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ChevronRight,
  LockKeyhole,
  Settings2,
  ShieldCheck,
  UserRound,
  Wallet,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

const settingsItems = [
  {
    title: "Profile",
    description:
      "Manage your username and personal account information.",
    href: "/dashboard/profile",
    icon: UserRound,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
    label: "Personal information",
  },
  {
    title: "PIN & Security",
    description:
      "Protect your account and manage your transaction PIN.",
    href: "/dashboard/security",
    icon: ShieldCheck,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    label: "Account protection",
  },
];

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-slate-50/80 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl space-y-7">
        {/* Page heading */}
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
            <Settings2 size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Settings
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-500 sm:text-base">
              Manage your Finova account, security, and preferences.
            </p>
          </div>
        </div>

        {/* Welcome banner */}
        <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#071A3D] via-[#0B2855] to-[#06142E] p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-blue-400/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 right-32 h-40 w-40 rounded-full bg-cyan-400/10 blur-2xl" />

          <div className="relative flex items-start gap-4">
            <div className="rounded-xl border border-white/15 bg-white/10 p-3">
              <Wallet size={25} />
            </div>

            <div>
              <p className="text-lg font-semibold sm:text-xl">
                Your account, your control.
              </p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
                Keep your personal information up to date and
                make sure your account stays protected.
              </p>
            </div>
          </div>
        </section>

        {/* Account settings */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Account & Security
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update your details and manage account protection.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {settingsItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <Card className="h-full rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-blue-200 group-hover:shadow-md">
                    <CardContent className="p-5 sm:p-6">
                      <div className="flex items-start gap-4">
                        <div
                          className={`shrink-0 rounded-xl p-3 ${item.iconBg} ${item.iconColor}`}
                        >
                          <Icon size={25} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <h3 className="font-semibold text-slate-900">
                              {item.title}
                            </h3>

                            <ChevronRight
                              size={20}
                              className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600"
                            />
                          </div>

                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {item.description}
                          </p>

                          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                            {item.label}
                            <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Notifications information */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Preferences
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Stay informed about activity on your account.
            </p>
          </div>

          <Card className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <CardContent className="flex items-start gap-4 p-5 sm:p-6">
              <div className="shrink-0 rounded-xl bg-violet-50 p-3 text-violet-600">
                <Bell size={24} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-slate-900">
                  Notifications
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Finova keeps you informed about transactions,
                  security events, and important account activity.
                  You can review your latest alerts using the
                  notification bell in your dashboard header.
                </p>

                <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800">
                  <CheckCircle2 size={17} className="shrink-0" />
                  <span>
                    Account activity notifications are available.
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Security reminder */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
          <LockKeyhole
            size={20}
            className="mt-0.5 shrink-0 text-blue-700"
          />

          <div>
            <p className="text-sm font-semibold text-slate-900">
              Keep your account secure
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Never share your transaction PIN or password with
              anyone. Finova security settings should be managed
              only through your authenticated account.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
