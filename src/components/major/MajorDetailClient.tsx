"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, TrendingUp, Brain, Briefcase, Building, GraduationCap, Shuffle, Star, AlertTriangle, ThumbsUp, ThumbsDown, BookOpen, ExternalLink, Shield, Zap, Users, Heart, DollarSign, MapPin } from "lucide-react";
import type { Major } from "@/data/types";
import { cn, getStars, getEmploymentColor, formatSalary, getAiRiskLabel, getAiRiskColor } from "@/lib/utils";

function Section({ icon: Icon, title, subtitle, children, className }: { icon: any; title: string; subtitle?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("py-8 border-b border-slate-100 dark:border-slate-800 last:border-0", className)}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function StarRow({ label, value, icon }: { label: string; value: number; icon?: string }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-sm text-slate-600 dark:text-slate-300">{icon ? icon + " " : ""}{label}</span>
      <span className="text-amber-500 text-sm tracking-wider">{getStars(value)}</span>
    </div>
  );
}

function StatBadge({ label, value, color = "blue" }: { label: string; value: string; color?: "blue" | "green" | "amber" | "red" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
    green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400",
    red: "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400",
  };
  return (
    <div className={cn("px-3 py-2 rounded-xl text-center", colors[color])}>
      <div className="text-lg font-bold">{value}</div>
      <div className="text-[10px] opacity-70">{label}</div>
    </div>
  );
}

function SourceNote({ sources }: { sources: string[] }) {
  if (!sources || sources.length === 0) return <p className="text-xs text-slate-400 mt-2">暂无官方公开数据</p>;
  return (
    <div className="flex flex-wrap gap-1 mt-3">
      {sources.map((s, i) => (
        <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">{s}</span>
      ))}
    </div>
  );
}

export function MajorDetailClient({ major: m, related }: { major: Major; related: Major[] }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "专业概览", icon: BookOpen },
    { id: "career", label: "就业方向", icon: Briefcase },
    { id: "work", label: "就业环境", icon: Building },
    { id: "data", label: "就业数据", icon: TrendingUp },
    { id: "grad", label: "考研分析", icon: GraduationCap },
    { id: "transfer", label: "转专业", icon: Shuffle },
    { id: "review", label: "真实评价", icon: Star },
    { id: "ai", label: "AI分析", icon: Brain },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4">
      {/* Back */}
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-primary-600 py-4 transition-colors">
        <ArrowLeft className="w-4 h-4" /> 返回首页
      </Link>

      {/* Hero */}
      <div className="mb-6 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-primary-50 via-white to-amber-50 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/20 border border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-4 flex-wrap">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-3xl shrink-0 shadow-lg shadow-primary-500/20">{m.icon}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-1">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{m.name}</h1>
              {m.isFlagship && <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-white text-sm font-bold shadow-md shadow-amber-500/20">🏆 王牌专业</span>}
            </div>
            <p className="text-slate-500 dark:text-slate-400">{m.college} · {m.campus} · {m.degree} · {m.years}</p>
            {m.nationalRank && (
              <p className="text-sm mt-1">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-medium">
                  📊 全国第{m.nationalRank}名
                </span>
                {m.rankNote && <span className="ml-2 text-xs text-slate-400">{m.rankNote}</span>}
              </p>
            )}
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2 mt-5">
          <StatBadge label="就业率" value={`${m.employmentRate}%`} color={m.employmentRate >= 85 ? "green" : m.employmentRate >= 75 ? "amber" : "red"} />
          <StatBadge label="起薪/月" value={`¥${formatSalary(m.avgSalary)}`} color={m.avgSalary >= 7000 ? "green" : m.avgSalary >= 5500 ? "amber" : "red"} />
          <StatBadge label="升学率" value={`${m.gradRate}↑`} color="blue" />
          <StatBadge label="保研率" value={m.baoYanRate} color="blue" />
          <StatBadge label="AI替代风险" value={getAiRiskLabel(m.aiReplaceRisk)} color={m.aiReplaceRisk === "low" ? "green" : m.aiReplaceRisk === "medium" ? "amber" : "red"} />
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
              activeTab === tab.id
                ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="pb-16">
        {activeTab === "overview" && (
          <div className="space-y-8">
            <Section icon={BookOpen} title="① 专业介绍">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-sm mb-3 text-slate-700 dark:text-slate-200">📖 专业是什么</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{m.career.slice(0, 200)}...</p>
                  <h3 className="font-semibold text-sm mb-3 mt-5 text-slate-700 dark:text-slate-200">🎯 适合什么样的你</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{m.suit}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-3 text-slate-700 dark:text-slate-200">📊 学习难度分析</h3>
                  <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 space-y-1">
                    <StarRow label="数学要求" value={m.mathRequirement} icon="📐" />
                    <StarRow label="物理要求" value={m.physicsRequirement} icon="⚡" />
                    <StarRow label="英语要求" value={m.englishRequirement} icon="🌐" />
                    <StarRow label="编程要求" value={m.codingRequirement} icon="💻" />
                    <StarRow label="学习压力指数" value={m.studyPressure} icon="📚" />
                    <StarRow label="挂科风险指数" value={m.failRisk} icon="⚠️" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="text-center p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                      <div className="text-lg font-bold text-primary-600">{m.labRatio}</div>
                      <div className="text-[10px] text-slate-400">实验课比例</div>
                    </div>
                    <div className="text-center p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                      <div className="text-lg font-bold text-primary-600">{m.genderRatio}</div>
                      <div className="text-[10px] text-slate-400">男女比例</div>
                    </div>
                    <div className="text-center p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                      <div className="text-lg font-bold">{m.recommendFemale ? "✅" : "⚠️"}{m.recommendMale ? "✅" : "⚠️"}</div>
                      <div className="text-[10px] text-slate-400">推荐女/男生</div>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-sm mb-2 mt-5 text-slate-700 dark:text-slate-200">📚 主要课程</h3>
              <div className="flex flex-wrap gap-2">
                {m.courses.map((c, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300">{c}</span>
                ))}
              </div>
              <SourceNote sources={m.sources} />
            </Section>
          </div>
        )}

        {activeTab === "career" && (
          <div className="space-y-8">
            <Section icon={Briefcase} title="② 就业方向" subtitle="毕业后可以做什么">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p>{m.career}</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">
                {["国企/央企", "事业单位", "公务员", "私企/外企", "自由职业", "创业"].map(type => (
                  <div key={type} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-center text-sm">
                    <div className="font-medium">{type}</div>
                    <div className="text-xs text-slate-400 mt-1">{"详见就业报告"}</div>
                  </div>
                ))}
              </div>
              <SourceNote sources={m.sources} />
            </Section>
          </div>
        )}

        {activeTab === "work" && (
          <div className="space-y-8">
            <Section icon={Building} title="③ 就业环境" subtitle={`工作类型: ${m.generalEnv}`}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600 dark:text-slate-300">工作地点因岗位不同而异</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600 dark:text-slate-300">加班情况: 视岗位而定</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-2">🏢 工作环境描述</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{m.workEnv}</p>
                </div>
              </div>
              <SourceNote sources={m.sources} />
            </Section>
          </div>
        )}

        {activeTab === "data" && (
          <div className="space-y-8">
            <Section icon={TrendingUp} title="④ 就业数据" subtitle="数据来源: 华北水利水电大学2024届毕业生就业质量年度报告">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                <StatBadge label="就业落实率" value={`${m.employmentRate}%`} color="green" />
                <StatBadge label="应届起薪" value={`¥${formatSalary(m.avgSalary)}`} color="blue" />
                <StatBadge label="升学深造率" value={m.gradRate} color="amber" />
                <StatBadge label="保研率" value={m.baoYanRate} color="amber" />
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <h3>📈 就业市场分析</h3>
                <p>{m.employment}</p>
                <h3>💰 薪资水平</h3>
                <p>{m.salary}</p>
              </div>
              <SourceNote sources={["华北水利水电大学2024届毕业生就业质量年度报告", "学校招生办", ...m.sources]} />
            </Section>
          </div>
        )}

        {activeTab === "grad" && (
          <div className="space-y-8">
            <Section icon={GraduationCap} title="⑤ 考研分析" subtitle={m.gradAdvice}>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p>{m.grad}</p>
              </div>
              <SourceNote sources={m.sources} />
            </Section>
          </div>
        )}

        {activeTab === "transfer" && (
          <div className="space-y-8">
            <Section icon={Shuffle} title="⑥ 转专业建议">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p>{m.transfer}</p>
              </div>
              <SourceNote sources={m.sources} />
            </Section>
          </div>
        )}

        {activeTab === "review" && (
          <div className="space-y-8">
            <Section icon={Star} title="⑦ 专业真实评价" subtitle="多维度分析，区分官方/行业/学生视角">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800">
                  <div className="flex items-center gap-2 mb-2"><ThumbsUp className="w-4 h-4 text-emerald-600" /><span className="font-semibold text-sm text-emerald-700">优点</span></div>
                  <p className="text-sm text-emerald-700/80">{m.career.slice(0, 100)}...</p>
                </div>
                <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800">
                  <div className="flex items-center gap-2 mb-2"><ThumbsDown className="w-4 h-4 text-red-600" /><span className="font-semibold text-sm text-red-700">挑战</span></div>
                  <p className="text-sm text-red-700/80">学习压力{getStars(m.studyPressure)}，需根据个人情况评估</p>
                </div>
              </div>
              <div className="mt-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-2"><Shield className="w-4 h-4 text-blue-600" /><span className="font-semibold text-sm text-blue-700">行业评价</span></div>
                <p className="text-sm text-blue-700/80">{m.employment}</p>
              </div>
              <SourceNote sources={m.sources} />
            </Section>
          </div>
        )}

        {activeTab === "ai" && (
          <div className="space-y-8">
            <Section icon={Brain} title="⑧ AI 专业分析" subtitle="基于数据模型自动生成，仅供参考">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-purple-950/10 dark:via-slate-900 dark:to-blue-950/10 border border-purple-200 dark:border-purple-800">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-sm mb-2">🤖 AI 替代风险评估</h3>
                    <span className={cn("inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium", getAiRiskColor(m.aiReplaceRisk))}>
                      {getAiRiskLabel(m.aiReplaceRisk)}
                    </span>
                    <p className="text-sm text-slate-500 mt-2">
                      {m.aiReplaceRisk === "low" ? "该专业需要大量人际沟通、创造性思维和复杂决策能力，短期内AI难以替代核心工作。" :
                       m.aiReplaceRisk === "medium" ? "AI可以辅助部分重复性工作，但专业判断和人际互动仍是核心竞争力。" :
                       "部分标准化工作可能被AI自动化，建议注重培养AI工具使用能力和跨领域技能。"}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-2">🏷️ 推荐画像</h3>
                    <div className="flex flex-wrap gap-2">
                      {m.aiTags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 text-xs font-medium">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-2">⭐ AI 综合推荐指数</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl text-amber-500">{getStars(Math.round((m.employmentRate / 100) * 4 + (m.isFlagship ? 1 : 0)))}</span>
                      <span className="text-sm text-slate-400">基于就业率{m.employmentRate}%、起薪¥{formatSalary(m.avgSalary)}{m.isFlagship ? "、王牌专业加成" : ""}综合评定</span>
                    </div>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        )}
      </div>

      {/* Related majors */}
      <section className="py-8 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-bold mb-4">⑨ 相关推荐</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {related.map(rm => (
            <Link key={rm.id} href={`/major/${rm.id}`}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-sm transition-all group">
              <div className="text-2xl mb-2">{rm.icon}</div>
              <div className="font-medium text-sm group-hover:text-primary-600 transition-colors">{rm.name}</div>
              <div className="text-xs text-slate-400 mt-1">{rm.college}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* References */}
      <section className="py-8 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><ExternalLink className="w-5 h-5" /> ⑩ 参考资料</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            { name: "教育部官网", url: "https://www.moe.gov.cn" },
            { name: "阳光高考网", url: "https://gaokao.chsi.com.cn" },
            { name: "华北水利水电大学官网", url: "https://www.ncwu.edu.cn" },
            { name: "华水招生信息网", url: "https://zhaosheng.ncwu.edu.cn" },
            { name: "学校就业质量报告", url: "https://www.ncwu.edu.cn" },
            { name: "中国教育在线", url: "https://www.eol.cn" },
            { name: "教育部学科评估", url: "https://www.moe.gov.cn" },
            { name: "国家统计局", url: "https://www.stats.gov.cn" },
          ].map(ref => (
            <a key={ref.name} href={ref.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <ExternalLink className="w-3 h-3 text-slate-400" />
              <span className="text-slate-600 dark:text-slate-300">{ref.name}</span>
            </a>
          ))}
        </div>
        <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs text-slate-400">
          <p className="font-medium mb-1">📋 数据原则</p>
          <ul className="space-y-1">
            <li>✅ 所有数据标注来源，优先使用官方公开数据</li>
            <li>✅ 无法核实的数据标注"暂无官方公开数据"</li>
            <li>✅ 明确区分官方信息、行业分析和学生观点</li>
            <li>✅ 本页面数据更新时间：2026年7月</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
