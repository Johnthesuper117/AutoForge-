import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import ToolWorkspace from "../../../components/ToolWorkspace";
import { tools } from "../../../lib/tools.mjs";

export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  return { title: tool ? `${tool.name} — Handyday` : "Tool not found — Handyday" };
}

export default async function ToolPage({ params }) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) notFound();

  return (
    <main className="min-h-[75vh] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <Link href="/tools" className="inline-flex items-center gap-2 text-sm font-medium text-[#68746d] transition hover:text-[#235b41]"><ArrowLeft size={16} /> All tools</Link>
        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#548168]">{tool.category}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">{tool.name}</h1>
          <p className="mt-3 text-[#68746d]">{tool.description}</p>
        </div>
        <div className="mt-8 rounded-[26px] border border-[#e5eae3] bg-white p-5 shadow-[0_18px_50px_-40px_rgba(23,65,40,.35)] sm:p-8">
          <ToolWorkspace slug={slug} />
        </div>
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-[#7b887e]"><ShieldCheck size={14} className="text-[#548168]" />Your work stays in this browser. Nothing is uploaded.</p>
      </div>
    </main>
  );
}
