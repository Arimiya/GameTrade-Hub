import { AppHeader } from "@/components/AppHeader";
import { EmptyState } from "@/components/EmptyState";

export default function MarketplacePage() {
  return (
    <main className="mx-auto min-h-screen max-w-[1800px] px-4 py-4 sm:px-6 lg:px-8">
      <AppHeader active="Marketplace" />
      <section className="premium-card rounded-3xl p-6">
        <p className="text-sm font-semibold text-cyan">Marketplace</p>
        <h1 className="mt-2 text-4xl font-black">Browse game accounts</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Approved listings will appear here after real sellers upload accounts and admin review is complete.</p>
      </section>
      <section className="mt-4">
        <EmptyState title="No accounts uploaded yet" body="No game accounts, screenshots, videos, or proof files have been submitted yet." />
      </section>
    </main>
  );
}
