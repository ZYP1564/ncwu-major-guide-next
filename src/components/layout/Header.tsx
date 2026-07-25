"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, Waves } from "lucide-react";
import { useRouter } from "next/navigation";

export function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      router.push(`/?q=${encodeURIComponent(q.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 dark:bg-slate-950/80 dark:border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary-600 dark:text-primary-400 shrink-0">
          <Waves className="w-6 h-6" />
          <span className="hidden sm:inline">华水专业指南</span>
        </Link>

        <form onSubmit={handleSearch} className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索专业、学院..."
            className="w-full h-9 pl-9 pr-4 rounded-full border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100 transition-all"
          />
        </form>

        <nav className="hidden md:flex items-center gap-1 text-sm">
          <Link href="/" className="px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">首页</Link>
          <Link href="/?flagship=1" className="px-3 py-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-700 dark:text-amber-400 transition-colors font-medium">王牌专业</Link>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1">
          <Link href="/" onClick={()=>setOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">🏠 首页</Link>
          <Link href="/?flagship=1" onClick={()=>setOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-700">🏆 王牌专业</Link>
        </div>
      )}
    </header>
  );
}
