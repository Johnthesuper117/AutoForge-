import "./globals.css";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export const metadata = {
  title: "Handyday — free tools for everyday work",
  description: "Simple, private, free browser tools for words, images, code, and more.",
};

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e7ebe4] bg-[#f7f8f4]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Handyday home">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#235b41] text-white">
            <Sparkles size={20} strokeWidth={2.2} />
          </span>
          <span className="text-[20px] font-bold tracking-[-0.06em]">handyday<span className="text-[#4d936d]">.</span></span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-3">
          <Link className="rounded-full px-3 py-2 text-sm font-medium text-[#526158] transition hover:bg-white hover:text-[#17211d] sm:px-4" href="/">Home</Link>
          <Link className="rounded-full px-3 py-2 text-sm font-medium text-[#526158] transition hover:bg-white hover:text-[#17211d] sm:px-4" href="/tools">All tools</Link>
          <Link className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-[#235b41] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#174a32] sm:ml-3" href="/ads">
            <span className="hidden sm:inline">Support us</span><span className="sm:hidden">Support</span><ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <footer className="border-t border-[#e7ebe4]">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-[#68746d] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>Free tools, made for everyday work.</p>
            <div className="flex gap-5">
              <Link className="hover:text-[#235b41]" href="/tools">Browse tools</Link>
              <Link className="hover:text-[#235b41]" href="/ads">Support us</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
