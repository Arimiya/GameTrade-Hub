import { Upload, Video, ImagePlus } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";

export default function SellAccountPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[1800px] px-4 py-4 sm:px-6 lg:px-8">
      <AppHeader active="Sell Account" />
      <section className="premium-card rounded-3xl p-6">
        <p className="text-sm font-semibold text-cyan">Sell Account</p>
        <h1 className="mt-2 text-4xl font-black">Create a verified listing</h1>
        <p className="mt-3 max-w-3xl text-slate-400">Sellers can upload account proof only when they are ready. No upload has been made yet.</p>
      </section>
      <section className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.75fr]">
        <form className="grid gap-4 rounded-3xl border border-line bg-white/[0.03] p-5">
          {["Game name", "Account level", "Rank", "Country", "Selling price"].map((label) => (
            <label className="grid gap-2 text-sm font-semibold text-slate-300" key={label}>
              {label}
              <input className="min-h-12 rounded-2xl border border-line bg-white/5 px-4 outline-none" placeholder={`Enter ${label.toLowerCase()}`} />
            </label>
          ))}
          <label className="grid gap-2 text-sm font-semibold text-slate-300">
            Description
            <textarea className="min-h-32 rounded-2xl border border-line bg-white/5 p-4 outline-none" placeholder="Describe the account without adding passwords or recovery details." />
          </label>
        </form>
        <aside className="grid gap-4">
          {[
            { title: "Screenshot proof", Icon: ImagePlus },
            { title: "Video proof", Icon: Video },
            { title: "Submit for admin review", Icon: Upload }
          ].map(({ title, Icon }) => (
            <div className="rounded-3xl border border-dashed border-blue-400/25 bg-white/[0.025] p-6" key={title}>
              <Icon className="h-8 w-8 text-blue-400" />
              <h2 className="mt-4 text-xl font-black">{title}</h2>
              <p className="mt-2 text-sm text-slate-400">Nothing uploaded yet.</p>
            </div>
          ))}
        </aside>
      </section>
    </main>
  );
}
