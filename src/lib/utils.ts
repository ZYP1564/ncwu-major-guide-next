import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSalary(n: number): string {
  if (n >= 10000) return (n/10000).toFixed(1) + "万";
  return n.toLocaleString();
}

export function getEmploymentColor(rate: number): string {
  if (rate >= 85) return "text-emerald-600";
  if (rate >= 75) return "text-amber-600";
  return "text-red-500";
}

export function getSalaryLevel(salary: number): "high" | "mid" | "low" {
  if (salary >= 7000) return "high";
  if (salary >= 5500) return "mid";
  return "low";
}

export function getStars(n: number): string {
  return "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getAiRiskLabel(risk: "low" | "medium" | "high"): string {
  switch (risk) {
    case "low": return "不易被AI替代";
    case "medium": return "部分可被AI辅助";
    case "high": return "AI替代风险较高";
  }
}

export function getAiRiskColor(risk: "low" | "medium" | "high"): string {
  switch (risk) {
    case "low": return "text-emerald-600 bg-emerald-50";
    case "medium": return "text-amber-600 bg-amber-50";
    case "high": return "text-red-600 bg-red-50";
  }
}
