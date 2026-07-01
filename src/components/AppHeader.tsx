import { Bell, ChevronDown, Search, ShieldCheck, UserRound } from "lucide-react";

const navItems = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Sell Account", href: "/sell-account" },
  { label: "Orders", href: "/orders" },
  { label: "Support", href: "/support" }
];

export function AppHeader({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-40 mb-4 grid gap-4 rounded-3xl border border-line bg-[#030816]/90 p-3 backdrop-blur-xl lg:grid-cols-[260px_1fr_auto]">
      <a className="flex items-center gap-3" href="/">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600/20 text-blue-400 ring-1 ring-blue-400/30">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight">GameTrust</h1>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Account Marketplace</p>
        </div>
      </a>
      <label className="flex min-h-12 items-center gap-3 rounded-2xl border border-line bg-white/5 px-4">
        <Search className="h-5 w-5 text-slate-500" />
        <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500" placeholder="Search games, accounts, ranks, keywords..." />
      </label>
      <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-300">
        {navItems.map((item) => (
          <a
            className={`rounded-xl px-4 py-3 ${active === item.label ? "bg-blue-500/15 text-white ring-1 ring-blue-500/30" : "hover:bg-white/5"}`}
            href={item.href}
            key={item.label}
          >
            {item.label}
          </a>
        ))}
        <Bell className="h-5 w-5" />
        <div className="flex items-center gap-2 rounded-2xl border border-line bg-white/5 px-3 py-2">
          <UserRound className="h-6 w-6 text-cyan" />
          <span>NightSlayer</span>
          <ChevronDown className="h-4 w-4" />
        </div>
      </nav>
    </header>
  );
}
