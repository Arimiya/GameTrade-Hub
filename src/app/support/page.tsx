import { LifeBuoy, ShieldAlert, WalletCards } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";

export default function SupportPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[1800px] px-4 py-4 sm:px-6 lg:px-8">
      <AppHeader active="Support" />
      <section className="premium-card rounded-3xl p-6">
        <p className="text-sm font-semibold text-cyan">Support</p>
        <h1 className="mt-2 text-4xl font-black">Get help safely</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Support tools will help users with payments, transfers, reports, and disputes when real activity starts.</p>
      </section>
      <section className="mt-4 grid gap-4 md:grid-cols-3">
        {[
          { title: "Payment help", body: "No payment tickets yet.", Icon: WalletCards },
          { title: "Dispute help", body: "No disputes opened yet.", Icon: ShieldAlert },
          { title: "General support", body: "No support requests yet.", Icon: LifeBuoy }
        ].map(({ title, body, Icon }) => (
          <div className="premium-card rounded-3xl p-6" key={title}>
            <Icon className="h-8 w-8 text-blue-400" />
            <h2 className="mt-4 text-xl font-black">{title}</h2>
            <p className="mt-2 text-sm text-slate-400">{body}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
