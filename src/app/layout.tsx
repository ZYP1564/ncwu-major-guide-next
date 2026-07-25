import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "华水专业指南 · 华北水利水电大学新生选专业必备",
    template: "%s | 华水专业指南",
  },
  description:
    "华北水利水电大学2026级新生专业指南。71个本科专业全覆盖，真实就业数据、考研分析、薪资前景、工作环境、转专业建议。帮你一分钟看懂大学四年。",
  keywords: [
    "华北水利水电大学", "华水", "专业选择", "新生指南", "就业率",
    "考研", "转专业", "王牌专业", "NCWU", "大学专业介绍",
  ],
  authors: [{ name: "华水小鹏" }],
  creator: "华水小鹏",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://zyp1564.github.io/ncwu-major-guide-next/",
    title: "华水专业指南 · 华北水利水电大学",
    description: "71个专业全覆盖，真实数据助你选对专业",
    siteName: "华水专业指南",
  },
  twitter: {
    card: "summary_large_image",
    title: "华水专业指南",
    description: "71个专业全覆盖，真实数据助你选对专业",
  },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://zyp1564.github.io"),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="manifest" href="/ncwu-major-guide-next/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="华水专业指南" />
        <link rel="icon" type="image/svg+xml" href="/ncwu-major-guide-next/favicon.svg" />
      </head>
      <body className="min-h-screen bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-50 flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
