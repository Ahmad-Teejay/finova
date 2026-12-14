import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CreditCard,
  Globe2,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

const activity = [
  { icon: ArrowDownLeft, title: "Wallet funding", detail: "Today · 10:42 AM", amount: "+₦25,000", positive: true },
  { icon: CreditCard, title: "Online purchase", detail: "Yesterday · 6:18 PM", amount: "−₦8,500", positive: false },
  { icon: ArrowUpRight, title: "Transfer to Tola", detail: "Yesterday · 1:05 PM", amount: "−₦12,000", positive: false },
];

const features = [
  {
    icon: Wallet,
    title: "Your money, in one place",
    description:
      "See your wallet balance and recent activity together, so it’s easier to stay on top of your day-to-day spending.",
  },
  {
    icon: MoveUpRight,
    title: "Move money with ease",
    description:
      "Fund your wallet and make transfers through a straightforward experience built around the way you bank.",
  },
  {
    icon: BarChart3,
    title: "A clearer view of spending",
    description:
      "Review what’s coming in and going out, and make your next money decision with more context.",
  },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 ${
        light ? "text-white" : "text-[#071A3D]"
      }`}
      aria-label="Finova home"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#1E64F0] text-white shadow-lg shadow-blue-950/15">
        <Wallet className="h-[19px] w-[19px]" strokeWidth={2.2} />
      </span>
      <span className="text-[21px] font-bold tracking-[-0.06em]">
        finova<span className="text-[#397AF3]">.</span>
      </span>
    </Link>
  );
}

function WalletPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto lg:mr-0">
      <div className="absolute -left-10 top-14 h-40 w-40 rounded-full bg-[#4C91FF]/25 blur-[80px]" />
      <div className="absolute -right-12 bottom-8 h-40 w-40 rounded-full bg-[#57D6C1]/15 blur-[70px]" />

      <div className="absolute -right-3 top-9 hidden items-center gap-2 rounded-2xl border border-white/15 bg-[#102A54]/90 px-4 py-3 text-xs font-medium text-blue-50 shadow-xl backdrop-blur sm:flex">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
          <Check className="h-4 w-4" />
        </span>
        Wallet updated
      </div>

      <div className="relative rounded-[28px] border border-white/15 bg-white p-4 shadow-[0_35px_100px_-38px_rgba(0,0,0,0.65)] sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#EDF3FF] text-[#1E64F0]">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#071A3D]">My wallet</p>
              <p className="mt-0.5 text-xs text-slate-400">NGN · Nigerian naira</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="More wallet options"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-50"
          >
            •••
          </button>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-[22px] bg-gradient-to-br from-[#071A3D] via-[#103875] to-[#1456B8] p-6 text-white sm:p-7">
          <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute -right-1 -top-9 h-40 w-40 rounded-full border border-white/10" />
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-blue-100/75">Available balance</p>
              <p className="mt-2 text-[34px] font-semibold tracking-[-0.055em] sm:text-[40px]">
                ₦284,500<span className="text-blue-200">.00</span>
              </p>
            </div>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-blue-50">
              NGN WALLET
            </span>
          </div>
          <div className="relative mt-7 flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-blue-100/60">
                Account holder
              </p>
              <p className="mt-1.5 text-sm font-semibold">Alex Morgan</p>
            </div>
            <div className="flex -space-x-2">
              <span className="h-7 w-7 rounded-full border-2 border-[#17488e] bg-[#F6B885]" />
              <span className="h-7 w-7 rounded-full border-2 border-[#17488e] bg-[#8EC8A9]" />
              <span className="h-7 w-7 rounded-full border-2 border-[#17488e] bg-[#B39DEC]" />
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 sm:p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF3FF] text-[#1E64F0]">
              <ArrowDownLeft className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] text-slate-400">Money in</p>
              <p className="mt-0.5 text-sm font-bold text-[#071A3D]">₦85,000</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 sm:p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EC8A45]">
              <ArrowUpRight className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] text-slate-400">Money out</p>
              <p className="mt-0.5 text-sm font-bold text-[#071A3D]">₦42,500</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-bold text-[#071A3D]">Recent activity</p>
            <span className="text-xs font-semibold text-[#397AF3]">View all</span>
          </div>
          <div className="space-y-1">
            {activity.map(({ icon: Icon, title, detail, amount, positive }) => (
              <div key={title} className="flex items-center justify-between rounded-xl px-1 py-2.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-500">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-700">{title}</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">{detail}</p>
                  </div>
                </div>
                <span className={`text-xs font-bold ${positive ? "text-emerald-600" : "text-slate-700"}`}>
                  {amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl sm:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <ShieldCheck className="h-[18px] w-[18px]" />
        </span>
        <div>
          <p className="text-xs font-bold text-[#071A3D]">Made for everyday money</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Simple, clear, and yours</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#071A3D]">
      <section className="relative isolate overflow-hidden bg-[#071A3D] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_48%,rgba(34,105,226,0.28),transparent_45%),radial-gradient(ellipse_at_8%_0%,rgba(35,74,139,0.24),transparent_36%)]" />
        <div className="absolute inset-0 -z-10 opacity-[0.11] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

        <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <Brand light />
          <nav className="hidden items-center gap-9 text-[13px] font-medium text-blue-100/75 md:flex" aria-label="Main navigation">
            <a href="#features" className="transition-colors hover:text-white">Features</a>
            <a href="#how-it-works" className="transition-colors hover:text-white">How it works</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden rounded-full px-4 py-2.5 text-[13px] font-semibold text-blue-50 transition-colors hover:bg-white/10 sm:inline-flex">
              Log in
            </Link>
            <Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-bold text-[#071A3D] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-blue-50 sm:px-5">
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-12 lg:pb-28 lg:pt-14">
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/[0.08] px-3.5 py-2 text-[11px] font-semibold tracking-wide text-blue-100">
              <Sparkles className="h-3.5 w-3.5 text-[#81B1FF]" />
              A simpler way to handle your money
            </div>
            <h1 className="mt-7 text-[46px] font-semibold leading-[1.08] tracking-[-0.06em] sm:text-[60px] lg:text-[68px]">
              Money moves better <span className="text-[#77A9FF]">with you.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-7 text-blue-100/70 sm:text-[17px] sm:leading-8">
              Meet a more considered way to manage your wallet. See what you have, follow where it goes, and make everyday money feel a little easier.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/signup" className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#397AF3] px-7 text-sm font-bold text-white shadow-[0_12px_32px_-10px_rgba(57,122,243,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#4A88FF]">
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#features" className="inline-flex h-14 items-center justify-center rounded-full px-6 text-sm font-semibold text-blue-100/80 transition-colors hover:text-white">
                Explore Finova <ArrowDownLeft className="ml-2 h-4 w-4 rotate-[-135deg]" />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-blue-100/65">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#6EE0BF]" /> Clear wallet overview</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#6EE0BF]" /> Simple transfers</span>
            </div>
          </div>

          <WalletPreview />
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-white/10 px-5 py-5 text-[11px] font-medium text-blue-100/55 sm:px-8 lg:px-12">
          <span>Thoughtful tools for everyday finances</span>
          <span className="inline-flex items-center gap-2"><Globe2 className="h-3.5 w-3.5" /> Made for life in Nigeria</span>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#397AF3]">Finances, made clearer</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#071A3D] sm:text-[42px]">
            A little more clarity goes a long way.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            The essentials for staying close to your money, with a wallet experience that feels right at home.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="group rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_12px_40px_-30px_rgba(7,26,61,0.3)] transition-all hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_24px_50px_-30px_rgba(30,100,240,0.28)] sm:p-7">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${index === 1 ? "bg-emerald-50 text-emerald-600" : "bg-[#EDF3FF] text-[#1E64F0]"}`}>
                <Icon className="h-[21px] w-[21px]" />
              </span>
              <h3 className="mt-6 text-[17px] font-bold tracking-tight text-[#071A3D]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[30px] bg-[#F4F7FB] px-7 py-9 sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:px-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#397AF3]">Your next step starts here</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#071A3D] sm:text-4xl">
              Make room for better money days.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Create your account and explore a more thoughtful way to manage your wallet.
            </p>
          </div>
          <Link href="/signup" className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[#071A3D] px-6 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#103875]">
            Get started <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 sm:flex-row sm:px-8 lg:px-12">
          <Brand />
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Finova. A clearer way to manage your money.
          </p>
          <Link href="/signup" className="text-xs font-semibold text-[#397AF3] hover:text-[#071A3D]">
            Get started <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </footer>
    </main>
  );
}