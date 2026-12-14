"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlignLeft, ArrowUpRight, ArrowLeftRight, Braces, Image, KeyRound, Search, ShieldCheck } from "lucide-react";
import { tools } from "../lib/tools.mjs";

const categories = ["All tools", "Text", "Image", "Developer", "Math"];
const icons = { "align-left": AlignLeft, "arrow-left-right": ArrowLeftRight, braces: Braces, image: Image, "key-round": KeyRound };
const accents = {
  violet: "bg-violet-100 text-violet-700",
  amber: "bg-amber-100 text-amber-700",
  blue: "bg-sky-100 text-sky-700",
  rose: "bg-rose-100 text-rose-700",
  emerald: "bg-emerald-100 text-emerald-700",
};

export default function ToolDirectory({ compact = false }) {
  const [active, setActive] = useState("All tools");
  const [query, setQuery] = useState("");
  const visibleTools = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCategory = active === "All tools" || tool.category === active;
      const matchesQuery = !normalized || `${tool.name} ${tool.description} ${tool.category}`.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [active, query]);

  return (
    <section id="tools" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#548168]">Pick a tool</p>
          <h2 className="text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">{compact ? "All the handy things" : "A little help goes a long way."}</h2>
        </div>
        <label className="flex h-12 w-full items-center gap-3 rounded-2xl border border-[#e2e8e0] bg-white px-4 text-[#718078] shadow-sm sm:max-w-[320px]">
          <Search size={18} />
          <span className="sr-only">Search tools</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tools..." className="w-full bg-transparent text-sm text-[#17211d] outline-none placeholder:text-[#99a39c]" />
          <kbd className="hidden rounded-md bg-[#f4f6f2] px-1.5 py-1 text-[10px] sm:block">⌘ K</kbd>
        </label>
      </div>
      <div className="mt-7 flex gap-2 overflow-x-auto pb-2" aria-label="Filter by category">
        {categories.map((category) => (
          <button key={category} onClick={() => setActive(category)} aria-pressed={active === category} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${active === category ? "bg-[#235b41] text-white" : "bg-white text-[#68746d] ring-1 ring-[#e5e9e3] hover:text-[#235b41]"}`}>
            {category}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTools.map((tool) => {
          const Icon = icons[tool.icon];
          return (
            <Link key={tool.slug} href={`/tools/${tool.slug}`} className="group rounded-[24px] border border-[#e6eae4] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#cddbcf] hover:shadow-[0_14px_38px_-24px_rgba(27,65,43,.32)] sm:p-6">
              <div className="flex items-start justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl ${accents[tool.accent]}`}><Icon size={22} strokeWidth={1.8} /></span>
                <ArrowUpRight size={18} className="text-[#a6afa8] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#235b41]" />
              </div>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#89958c]">{tool.category}</p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.04em]">{tool.name}</h3>
              <p className="mt-2 min-h-10 text-sm leading-5 text-[#68746d]">{tool.description}</p>
              <div className="mt-5 flex items-center gap-2 border-t border-[#eff1ed] pt-4 text-xs font-medium text-[#748178]">
                <ShieldCheck size={14} className="text-[#548168]" /> {tool.time}
              </div>
            </Link>
          );
        })}
      </div>
      {visibleTools.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-sm text-[#68746d]">No tools match that search. Try another name or category.</p>}
    </section>
  );
}
