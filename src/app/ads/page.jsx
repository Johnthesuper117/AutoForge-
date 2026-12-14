import Link from "next/link";
import { ArrowLeft, Heart, Leaf, ShieldCheck, Sparkles } from "lucide-react";

export const metadata = { title: "Support Handyday — keep the tools free" };

function AdSlot({ label, className = "" }) {
  return <div className={`flex min-h-28 flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd6ca] bg-[#f5f8f3] px-5 py-6 text-center ${className}`}><span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b978d]">Advertisement</span><span className="mt-2 text-xs text-[#98a29a]">{label}</span></div>;
}

export default function AdsPage() {
  return (
    <main className="min-h-[80vh] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#68746d] transition hover:text-[#235b41]"><ArrowLeft size={16} /> Back home</Link>
        <section className="mx-auto max-w-2xl py-10 text-center sm:py-14">
          <span className="mx-auto grid size-14 place-items-center rounded-[20px] bg-[#e8f1e8] text-[#397050]"><Heart size={23} /></span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#548168]">A little support goes a long way</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.065em] sm:text-6xl">Help keep handy tools free.</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#68746d]">Handyday is free to use and doesn’t ask for an account. A few thoughtfully placed ads help cover the costs and keep it that way.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-medium text-[#69776e]">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} className="text-[#548168]" /> No tracking required for our tools</span>
            <span className="inline-flex items-center gap-1.5"><Leaf size={14} className="text-[#548168]" /> Your files stay on your device</span>
          </div>
        </section>

        <section aria-label="Advertisement placements" className="space-y-5">
          <div className="flex items-center gap-3"><span className="h-px flex-1 bg-[#e5eae3]" /><span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#98a29a]">Supporter placements</span><span className="h-px flex-1 bg-[#e5eae3]" /></div>
          <AdSlot label="Banner placement · 728 × 90" className="min-h-32" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e5eae3] bg-white p-5">
              <div className="mb-4 flex items-center gap-2 text-[#7f8d82]"><Sparkles size={15} /><span className="text-[10px] font-bold uppercase tracking-[0.15em]">Featured sponsor</span></div>
              <AdSlot label="A relevant sponsor may appear here" className="min-h-36" />
            </div>
            <div className="rounded-2xl border border-[#e5eae3] bg-white p-5">
              <div className="mb-4 flex items-center gap-2 text-[#7f8d82]"><Heart size={15} /><span className="text-[10px] font-bold uppercase tracking-[0.15em]">Recommended for you</span></div>
              <AdSlot label="Carefully selected partner offers" className="min-h-36" />
            </div>
          </div>
          <AdSlot label="Partner message placement" className="min-h-28" />
        </section>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-5 text-[#87938a]">Ad placements are clearly marked. They don’t affect how the free tools work, and your files are never sent to advertisers.</p>
      </div>
    </main>
  );
}
