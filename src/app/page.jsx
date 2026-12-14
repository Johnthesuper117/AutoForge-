import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Sparkles } from "lucide-react";
import ToolDirectory from "../components/ToolDirectory";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-20 size-[460px] rounded-full bg-[#e6f0e5] blur-3xl" />
        <div className="pointer-events-none absolute -left-44 bottom-0 size-[360px] rounded-full bg-[#f1ead8] blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce7dc] bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#376c4e] shadow-sm">
              <Sparkles size={14} /> Your little corner of useful
            </div>
            <h1 className="max-w-[740px] text-[clamp(3.2rem,7vw,5.8rem)] font-semibold leading-[.98] tracking-[-0.075em]">
              Everyday tasks,<br /><span className="text-[#4a805e]">a little easier.</span>
            </h1>
            <p className="mt-6 max-w-[530px] text-base leading-7 text-[#68746d] sm:text-lg sm:leading-8">
              Handy tools for words, images, code, and numbers. Free to use, private by nature, and ready when you are.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#tools" className="inline-flex items-center gap-2 rounded-full bg-[#235b41] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#174a32]">Explore the tools <ArrowDown size={16} /></Link>
              <Link href="/ads" className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-semibold text-[#526158] hover:text-[#235b41]">How it stays free <ArrowUpRight size={15} /></Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#68746d]">
              {["No sign-up", "Your files stay yours", "Free, always"].map((item) => <span className="inline-flex items-center gap-1.5" key={item}><Check size={14} className="text-[#4a805e]" />{item}</span>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute -left-4 top-10 size-20 rounded-[26px] bg-[#dbe9d8] rotate-[-12deg]" />
            <div className="absolute -right-3 bottom-10 size-16 rounded-full bg-[#f0dfc0]" />
            <div className="relative rounded-[30px] border border-white/80 bg-white/75 p-4 shadow-[0_24px_80px_-40px_rgba(28,66,43,.32)] backdrop-blur">
              <div className="flex items-center justify-between px-2 py-2">
                <div><p className="text-xs font-medium text-[#89958c]">A good day to get things done</p><p className="mt-1 text-lg font-semibold tracking-[-0.04em]">Your toolkit</p></div>
                <span className="grid size-10 place-items-center rounded-full bg-[#e8f1e8] text-[#397050]"><Sparkles size={18} /></span>
              </div>
              <div className="mt-3 space-y-2.5">
                {[["{}","Tidy up your JSON","Developer","#eee8fb","#7653ac"],["Aa","Count every word","Text","#e5f1fb","#4381a7"],["↔","Convert measurements","Math","#e5f1e9","#4d805d"]].map(([icon,title,category,bg,color]) => (
                  <div key={title} className="flex items-center gap-3 rounded-2xl border border-[#edf0eb] bg-white px-3.5 py-3">
                    <span className="grid size-10 place-items-center rounded-xl text-sm font-semibold" style={{ backgroundColor: bg, color }}>{icon}</span>
                    <div className="flex-1"><p className="text-sm font-semibold">{title}</p><p className="mt-0.5 text-xs text-[#8a968e]">{category} tool</p></div>
                    <ArrowUpRight size={16} className="text-[#9ca69e]" />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-[#f0f5ef] py-3 text-xs font-medium text-[#4c7558]"><Check size={14} /> Everything happens in your browser</div>
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl bg-[#235b41] px-4 py-3 text-white shadow-lg">
              <p className="text-xs text-white/70">A handful of tools</p><p className="mt-0.5 text-sm font-semibold">For a lot of little jobs</p>
            </div>
          </div>
        </div>
      </section>
      <ToolDirectory />
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="flex flex-col justify-between gap-5 rounded-[26px] bg-[#eaf0e7] p-6 sm:flex-row sm:items-center sm:p-8">
          <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#548168]">Free for everyone</p><h2 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">Good tools should be easy to reach.</h2><p className="mt-2 text-sm text-[#68746d]">A few quiet ads help keep Handyday free and independent.</p></div>
          <Link href="/ads" className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#235b41] transition hover:bg-[#f7faf6] sm:self-auto">Support the tools <ArrowUpRight size={15} /></Link>
        </div>
      </section>
    </main>
  );
}
