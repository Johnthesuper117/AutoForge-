import ToolDirectory from "../../components/ToolDirectory";

export const metadata = { title: "All tools — Handyday" };

export default function AllToolsPage() {
  return <main className="min-h-[65vh]"><div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 sm:pt-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#548168]">The whole collection</p><h1 className="mt-2 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">All the handy things.</h1><p className="mt-3 max-w-xl text-[#68746d]">A growing set of small, simple utilities. Pick one and get straight to work.</p></div><ToolDirectory compact /></main>;
}
