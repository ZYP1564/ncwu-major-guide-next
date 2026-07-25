import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getMajorById, getRelatedMajors, MAJORS } from "@/data/majors";
import { MajorDetailClient } from "@/components/major/MajorDetailClient";

interface Props { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return MAJORS.map(m => ({ id: m.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const m = getMajorById(id);
  if (!m) return { title: "专业未找到" };
  return {
    title: `${m.name} - ${m.college}`,
    description: `${m.name}专业详情：就业率${m.employmentRate}%、起薪¥${m.avgSalary}、${m.gradAdvice}。${m.career.slice(0, 80)}...`,
    openGraph: {
      title: `${m.name} · 华水专业指南`,
      description: `${m.isFlagship ? "🏆 王牌专业 · " : ""}就业率${m.employmentRate}% · 起薪¥${m.avgSalary}/月`,
    },
  };
}

export default async function MajorDetailPage({ params }: Props) {
  const { id } = await params;
  const major = getMajorById(id);
  if (!major) notFound();
  const related = getRelatedMajors(major);

  return <MajorDetailClient major={major} related={related} />;
}
