import { ShieldCheck } from "lucide-react";

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="grid min-h-64 place-items-center rounded-3xl border border-dashed border-blue-400/25 bg-white/[0.025] p-8 text-center">
      <div>
        <ShieldCheck className="mx-auto h-12 w-12 text-blue-400" />
        <h2 className="mt-4 text-2xl font-black">{title}</h2>
        <p className="mt-2 max-w-xl text-sm text-slate-400">{body}</p>
      </div>
    </div>
  );
}
