"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, TrendingUp, Clock, ArrowRight, Sparkles } from "lucide-react";
import { MAJORS, searchMajors, getHotMajors, FLAGSHIP_COUNT, MAJOR_COUNT } from "@/data/majors";

function HomeContent() {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [results, setResults] = useState<typeof MAJORS>([]);
  const [showResults, setShowResults] = useState(false);
  const [recentViews, setRecentViews] = useState<string[]>([]);

  const hotMajors = getHotMajors();
  const flagship = params.get("flagship") === "1";

  useEffect(() => {
    try { const saved = localStorage.getItem("ncwu-recent"); if (saved) setRecentViews(JSON.parse(saved)); } catch {}
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.trim().length >= 1) { setResults(searchMajors(value)); setShowResults(true); }
    else { setResults([]); setShowResults(false); }
  };

  const goToMajor = (id: string) => {
    try {
      const recent = JSON.parse(localStorage.getItem("ncwu-recent") || "[]");
      const updated = [id, ...recent.filter((x: string) => x !== id)].slice(0, 6);
      localStorage.setItem("ncwu-recent", JSON.stringify(updated));
    } catch {}
    router.push(`/major/${id}`);
  };

  const recentMajors = recentViews.map(id => MAJORS.find(m => m.id === id)).filter(Boolean);

  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(26,95,180,0.08),transparent_70%)]" />
        <div className="max-w-4xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100/80 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 text-sm font-medium mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" /> 2026级新生专属 · {MAJOR_COUNT}个专业 · {FLAGSHIP_COUNT}个王牌专业
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            欢迎来到<span className="text-primary-600 dark:text-primary-400">华水专业指南</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            一分钟，看懂你的大学四年。真实数据，帮你选对专业。
          </p>
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="text" value={query} onChange={e => handleSearch(e.target.value)}
                onFocus={() => query.trim() && setShowResults(true)}
                onBlur={() => setTimeout(() => setShowResults(false), 200)}
                placeholder="输入专业名称、学院或关键词..." autoComplete="off"
                className="w-full h-14 pl-12 pr-4 rounded-2xl border-2 border-slate-200 bg-white text-lg shadow-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white transition-all" />
            </div>
            {showResults && results.length > 0 && (
              <div className="absolute top-full mt-2 left-0 right-0 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl max-h-96 overflow-y-auto z-50">
                {results.slice(0, 15).map(m => (
                  <button key={m.id} onClick={() => goToMajor(m.id)}
                    className="w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-3 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl">{m.icon}</span>
                      <div className="min-w-0"><div className="font-medium text-sm truncate">{m.name}</div><div className="text-xs text-slate-400">{m.college}</div></div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {m.isFlagship && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 font-medium">王牌</span>}
                      <ArrowRight className="w-4 h-4 text-slate-300" />
                    </div>
                  </button>
                ))}
              </div>
            )}
            {showResults && query.trim() && results.length === 0 && (
              <div className="absolute top-full mt-2 left-0 right-0 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl p-8 text-center z-50">
                <p className="text-slate-400">未找到匹配的专业</p><p className="text-sm text-slate-400 mt-1">试试其他关键词</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 pb-16 space-y-12">
        <section>
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-semibold">{flagship ? "🏆 王牌专业" : "🔥 热门推荐"}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {(flagship ? MAJORS.filter(m => m.isFlagship) : hotMajors).map(m => (
              <button key={m.id} onClick={() => goToMajor(m.id)}
                className="group p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-left hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200">
                <div className="text-2xl mb-2">{m.icon}</div>
                <div className="font-medium text-sm group-hover:text-primary-600 transition-colors">{m.name}</div>
                <div className="text-xs text-slate-400 mt-1">{m.college}</div>
                {m.isFlagship && <span className="inline-block mt-2 text-[10px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 font-medium">🏆 王牌</span>}
              </button>
            ))}
          </div>
        </section>

        {recentMajors.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-4"><Clock className="w-5 h-5 text-slate-400" /><h2 className="text-lg font-semibold">最近浏览</h2></div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {recentMajors.filter(Boolean).map((m: any) => (
                <button key={m!.id} onClick={() => goToMajor(m!.id)}
                  className="shrink-0 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left">
                  <div className="flex items-center gap-2"><span>{m!.icon}</span><span className="text-sm font-medium">{m!.name}</span></div>
                </button>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-lg font-semibold mb-4">📚 按学院浏览全部专业</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {(() => {
              const collegeMap = new Map<string, { icon: string; count: number; flagships: number }>();
              MAJORS.forEach(m => {
                if (!collegeMap.has(m.college)) collegeMap.set(m.college, { icon: m.icon, count: 0, flagships: 0 });
                const e = collegeMap.get(m.college)!; e.count++; if (m.isFlagship) e.flagships++;
              });
              return Array.from(collegeMap.entries()).map(([college, data]) => (
                <button key={college} onClick={() => { const fm = MAJORS.find(m => m.college === college); if (fm) goToMajor(fm.id); }}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-left hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-sm transition-all duration-200">
                  <div className="flex items-center gap-2 mb-1"><span className="text-xl">{data.icon}</span><span className="font-medium text-sm">{college}</span></div>
                  <div className="text-xs text-slate-400">{data.count}个专业{data.flagships > 0 && <span className="text-amber-600 ml-2">⭐{data.flagships}个王牌</span>}</div>
                </button>
              ));
            })()}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" /></div>}>
      <HomeContent />
    </Suspense>
  );
}
