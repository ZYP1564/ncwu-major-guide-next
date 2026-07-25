export interface Major {
  id: string;
  name: string;
  college: string;
  campus: string;
  years: string;
  degree: string;
  category: string;
  icon: string;
  // Rankings
  nationalRank: number | null;
  isFlagship: boolean;
  rankNote: string | null;
  // Stats
  employmentRate: number;
  avgSalary: number;
  gradRate: string;
  baoYanRate: string;
  gradAdvice: string;
  generalEnv: string;
  // Detailed sections
  career: string;
  suit: string;
  employment: string;
  salary: string;
  workEnv: string;
  grad: string;
  transfer: string;
  courses: string[];
  // New fields for v3
  mathRequirement: number;    // 1-5 stars
  physicsRequirement: number;
  englishRequirement: number;
  codingRequirement: number;
  studyPressure: number;       // 1-5
  failRisk: number;            // 1-5
  labRatio: string;
  genderRatio: string;
  recommendFemale: boolean;
  recommendMale: boolean;
  aiReplaceRisk: "low" | "medium" | "high";
  // AI analysis
  aiTags: string[];
  // Source refs
  sources: string[];
}

export interface College {
  name: string;
  icon: string;
  majors: Major[];
  flagshipCount: number;
}
