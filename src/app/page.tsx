import {
  AlertTriangle,
  BadgeCheck,
  Banknote,
  Bell,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Database,
  Gamepad2,
  Headphones,
  Heart,
  Landmark,
  LockKeyhole,
  MessageSquare,
  PackageCheck,
  Phone,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Star,
  Store,
  UserRound,
  Wallet
} from "lucide-react";
import { adminStats, games, listings } from "@/lib/mock-data";

const flow = [
  { title: "Buyer Pays", copy: "Mobile Money, bank transfer, or Visa card", Icon: Smartphone },
  { title: "Escrow Hold", copy: "Payment is held securely", Icon: LockKeyhole },
  { title: "Seller Transfers", copy: "Account handover starts", Icon: PackageCheck },
  { title: "Buyer Confirms", copy: "Buyer verifies access", Icon: CheckCircle2 },
  { title: "Seller Gets Paid", copy: "Funds are released after confirmation", Icon: Wallet }
];

const trustItems = [
  { title: "Verified Sellers", copy: "KYC and account proof review", Icon: ShieldCheck },
  { title: "Buyer Protection", copy: "Escrow before seller payout", Icon: LockKeyhole },
  { title: "Dispute Resolution", copy: "Admin reviews evidence", Icon: AlertTriangle },
  { title: "In-App Chat", copy: "Warnings against scam messages", Icon: MessageSquare },
  { title: "Fraud Detection", copy: "Reports and listing moderation", Icon: BadgeCheck },
  { title: "Admin Logs", copy: "Every admin action is recorded", Icon: Database }
];

const dashboardCards = [
  { title: "Buyer Dashboard", items: ["Browse accounts", "My orders", "Payment history", "Dispute center", "Wishlist", "Messages"] },
  { title: "Seller Dashboard", items: ["Create listing", "Manage listings", "Pending orders", "Wallet balance", "Withdrawal requests", "Verification status"] },
  { title: "Admin Dashboard", items: ["Approve listings", "Resolve disputes", "Payment oversight", "Platform settings", "User management", "Analytics charts"] }
];

const heroPayments = [
  { title: "Secure Escrow", copy: "100% buyer protection", Icon: ShieldCheck },
  { title: "Mobile Money", copy: "Fast Ghana checkout", Icon: Smartphone },
  { title: "Bank Transfer", copy: "Direct and reliable", Icon: Landmark },
  { title: "Visa Card", copy: "Instant and secure", Icon: CreditCard }
];

const paymentOptions = [
  { label: "Mobile Money", Icon: Smartphone },
  { label: "Bank Transfer", Icon: Landmark },
  { label: "Visa Card", Icon: CreditCard }
];

const footerStats = [
  { title: "Trusted by 50,000+", copy: "Gamers worldwide", Icon: Store },
  { title: "4.8 / 5", copy: "Average seller rating", Icon: Star },
  { title: "24/7 Support", copy: "Always here to help", Icon: Headphones },
  { title: "Clear Payments", copy: "Transparent order records", Icon: Banknote }
];

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-[1800px] px-4 py-4 sm:px-6 lg:px-8">
      <header className="sticky top-0 z-40 mb-4 grid gap-4 rounded-3xl border border-line bg-[#030816]/90 p-3 backdrop-blur-xl lg:grid-cols-[260px_1fr_auto]">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600/20 text-blue-400 ring-1 ring-blue-400/30">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight">GameTrust</h1>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Account Marketplace</p>
          </div>
        </div>
        <label className="flex min-h-12 items-center gap-3 rounded-2xl border border-line bg-white/5 px-4">
          <Search className="h-5 w-5 text-slate-500" />
          <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500" placeholder="Search games, accounts, ranks, keywords..." />
          <span className="hidden rounded-lg bg-white/5 px-2 py-1 text-xs text-slate-400 sm:block">⌘ K</span>
        </label>
        <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-300">
          {["Marketplace", "Sell Account", "Orders", "Messages", "Support"].map((item, index) => (
            <a className={`rounded-xl px-4 py-3 ${index === 0 ? "bg-blue-500/15 text-white ring-1 ring-blue-500/30" : "hover:bg-white/5"}`} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
              {item}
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

      <section className="grid gap-4 xl:grid-cols-[1.5fr_0.95fr_0.8fr]">
        <div className="hero-art min-h-[420px] rounded-3xl border border-line p-7 shadow-glow">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
              <ShieldCheck className="h-4 w-4" /> Trusted escrow marketplace for gaming accounts
            </span>
            <h2 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">
              Buy & Sell Gaming Accounts <span className="bg-gradient-to-r from-blue-400 via-cyan to-violet bg-clip-text text-transparent">Securely</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-slate-300">
              Secure escrow, Mobile Money, Bank Transfer, Visa card payments, seller verification, dispute protection, and encrypted account-transfer flow.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#marketplace" className="rounded-2xl bg-blue-600 px-5 py-3 font-bold shadow-glow">Buy Game Account</a>
              <a href="#sell-account" className="rounded-2xl border border-line bg-white/5 px-5 py-3 font-bold">Sell Game Account</a>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-4">
              {heroPayments.map(({ title, copy, Icon }) => (
                <div className="rounded-2xl border border-line bg-black/30 p-4" key={title}>
                  <Icon className="mb-3 h-6 w-6 text-blue-400" />
                  <strong className="block text-sm">{title}</strong>
                  <span className="text-xs text-slate-400">{copy}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="premium-card rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold">Secure Escrow Flow</h3>
              <p className="text-sm text-slate-400">Safe trades. Happy gamers.</p>
            </div>
            <span className="rounded-full bg-mint/10 px-3 py-1 text-sm font-bold text-mint">How it works</span>
          </div>
          <div className="mt-8 grid gap-5">
            {flow.map(({ title, copy, Icon }, index) => (
              <div className="grid grid-cols-[42px_1fr] gap-4" key={title}>
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-white/5 text-cyan">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">0{index + 1}</span>
                    <strong>{title}</strong>
                  </div>
                  <p className="text-sm text-slate-400">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="grid gap-4">
          <div className="premium-card rounded-3xl p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-cyan">Protected Marketplace</p>
                <h3 className="mt-2 text-3xl font-black text-blue-400">Safe checkout</h3>
                <p className="mt-2 text-sm text-slate-300">Payments are tracked, verified, and held until delivery is confirmed.</p>
              </div>
              <ShieldCheck className="h-16 w-16 text-violet" />
            </div>
          </div>
          <div className="premium-card rounded-3xl p-6">
            <h3 className="text-lg font-bold">Flexible Payment Options</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {paymentOptions.map(({ Icon, label }) => (
                <div className="rounded-2xl border border-line bg-white/5 p-4 text-center" key={label}>
                  <Icon className="mx-auto mb-2 h-6 w-6 text-amber" />
                  <p className="text-xs font-bold">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="mt-4 grid gap-3 rounded-3xl border border-line bg-white/[0.03] p-4 lg:grid-cols-6">
        {trustItems.map(({ title, copy, Icon }) => (
          <div className="rounded-2xl border border-line bg-white/[0.03] p-4" key={title}>
            <Icon className="mb-3 h-6 w-6 text-mint" />
            <h3 className="text-sm font-bold">{title}</h3>
            <p className="text-xs text-slate-400">{copy}</p>
          </div>
        ))}
      </section>

      <section id="marketplace" className="mt-4 rounded-3xl border border-line bg-white/[0.03] p-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black">Top Verified Listings</h2>
            <p className="text-sm text-slate-400">Public listings never expose Gmail passwords, recovery email, phone numbers, or verification codes.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["All Games", "All Platforms", "Sort: Recommended", "Filters"].map((filter) => (
              <button className="rounded-xl border border-line bg-white/5 px-4 py-2 text-sm text-slate-300" key={filter}>{filter}</button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {listings.map((listing) => (
            <article className="overflow-hidden rounded-3xl border border-line bg-[#071326] shadow-glow" key={listing.id}>
              <div className="relative h-40 bg-cover bg-center" style={{ backgroundImage: `url(${listing.image})` }}>
                <span className="absolute left-3 top-3 rounded-lg bg-red-500 px-2 py-1 text-xs font-black">{listing.badge}</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold">{listing.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{listing.game} • {listing.country}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-300">
                  <span className="rounded-xl bg-white/5 p-2">Level: {listing.level}</span>
                  <span className="rounded-xl bg-white/5 p-2">Rank: {listing.rank}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <strong className="text-xl text-blue-400">GHS {listing.price}</strong>
                  <span className="flex items-center gap-1 text-sm text-amber"><Star className="h-4 w-4 fill-amber" /> {listing.rating}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-400">
                  <span>{listing.seller} <BadgeCheck className="inline h-4 w-4 text-blue-400" /></span>
                  <button className="grid h-10 w-10 place-items-center rounded-xl bg-violet/80"><ShoppingCart className="h-5 w-5" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="sell-account" className="mt-4 grid gap-4 xl:grid-cols-[1fr_0.9fr]">
        <div className="premium-card rounded-3xl p-6">
          <h2 className="text-2xl font-black">Safe Sell Account Flow</h2>
          <p className="mt-2 text-slate-400">Sellers can submit public account proof, but private transfer details are encrypted and only unlocked at the correct order stage.</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {["Game name, level, rank, skins, players, coins", "Screenshots and video proof", "Linked email type and country", "No public passwords or recovery codes", "Admin approval before public listing", "Secure delivery only after escrow payment"].map((item) => (
              <div className="rounded-2xl border border-line bg-white/5 p-4 text-sm text-slate-300" key={item}>
                <CheckCircle2 className="mb-2 h-5 w-5 text-mint" /> {item}
              </div>
            ))}
          </div>
        </div>
        <div className="premium-card rounded-3xl p-6">
          <h2 className="text-2xl font-black">Sensitive Transfer Security</h2>
          <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-100">
            Do not post Gmail passwords, recovery emails, phone numbers, or verification codes in public listings or chats.
          </div>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <p><LockKeyhole className="mr-2 inline h-4 w-4 text-cyan" /> Transfer instructions are encrypted.</p>
            <p><ShieldCheck className="mr-2 inline h-4 w-4 text-mint" /> Buyer sees them only after successful escrow payment.</p>
            <p><AlertTriangle className="mr-2 inline h-4 w-4 text-amber" /> Chat warns users about off-platform payments and sensitive codes.</p>
          </div>
        </div>
      </section>

      <section id="orders" className="mt-4 grid gap-4 xl:grid-cols-3">
        {dashboardCards.map(({ title, items }) => (
          <div className="premium-card rounded-3xl p-6" key={title}>
            <h2 className="text-xl font-black">{title}</h2>
            <div className="mt-4 grid gap-2">
              {items.map((item) => (
                <div className="flex items-center gap-2 rounded-xl border border-line bg-white/5 p-3 text-sm text-slate-300" key={item}>
                  <CheckCircle2 className="h-4 w-4 text-mint" /> {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section id="admin-dashboard" className="mt-4 rounded-3xl border border-line bg-white/[0.03] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black">Admin Control Center</h2>
            <p className="mt-2 text-slate-400">Approve listings, manage users, resolve disputes, review payments, and audit every admin action.</p>
          </div>
          <button className="rounded-2xl border border-line bg-white/5 px-5 py-3 font-bold">Secure admin settings</button>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3 xl:grid-cols-6">
          {adminStats.map(([label, value]) => (
            <div className="rounded-2xl border border-line bg-white/5 p-4" key={label}>
              <p className="text-xs text-slate-400">{label}</p>
              <strong className="mt-2 block text-xl text-white">{value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section id="messages" className="mt-4 grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="premium-card rounded-3xl p-6">
          <h2 className="text-xl font-black">In-App Messaging Safety</h2>
          <p className="mt-2 text-slate-400">Chats are for questions, proof requests, order updates, and dispute evidence. They should not be used to bypass payment.</p>
          <div className="mt-4 rounded-2xl border border-amber/20 bg-amber/10 p-4 text-sm text-amber-100">
            Scam warning: messages containing passwords, recovery codes, WhatsApp payment requests, or direct payment language should be blocked or flagged.
          </div>
        </div>
        <div className="premium-card rounded-3xl p-6">
          <h2 className="text-xl font-black">Dispute Review</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {["Fake account", "Login fails", "Seller refuses transfer", "Account recovered after purchase", "Missing skins or coins", "Payment confirmation mismatch"].map((reason) => (
              <div className="rounded-2xl border border-line bg-white/5 p-3 text-sm text-slate-300" key={reason}>{reason}</div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-4 grid gap-4 rounded-3xl border border-line bg-[#030816]/80 p-6 md:grid-cols-4">
        {footerStats.map(({ Icon, title, copy }) => (
          <div className="flex items-center gap-3" key={title}>
            <Icon className="h-8 w-8 text-blue-400" />
            <div>
              <strong>{title}</strong>
              <p className="text-sm text-slate-400">{copy}</p>
            </div>
          </div>
        ))}
      </footer>
    </main>
  );
}
