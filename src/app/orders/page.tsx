import { AppHeader } from "@/components/AppHeader";
import { EmptyState } from "@/components/EmptyState";

export default function OrdersPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[1800px] px-4 py-4 sm:px-6 lg:px-8">
      <AppHeader active="Orders" />
      <section className="premium-card rounded-3xl p-6">
        <p className="text-sm font-semibold text-cyan">Orders</p>
        <h1 className="mt-2 text-4xl font-black">Track protected purchases</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Orders will appear here after a buyer starts checkout.</p>
      </section>
      <section className="mt-4">
        <EmptyState title="No orders yet" body="No buyer has placed an order, paid into escrow, or started a transfer." />
      </section>
    </main>
  );
}
