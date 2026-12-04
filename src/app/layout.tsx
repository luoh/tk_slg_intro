import type { Metadata } from "next";
import { Noto_Sans_SC, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Sidebar, MobileNav } from "@/components/Sidebar";
import { SearchBox } from "@/components/SearchBox";

const noto = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "三国志·战略版 知识库",
  description:
    "三国志·战略版 武将 / 战法 / 装备 / 赛季 全量离线知识库。数据来源：灵犀互娱官方数据站。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={`${noto.variable} ${grotesk.variable}`}>
      <body className="paper-texture font-sans antialiased">
        <Sidebar />
        <div className="lg:pl-[272px]">
          <header className="sticky top-0 z-30 hidden items-center justify-between gap-4 border-b border-line bg-paper/92 px-8 py-3.5 backdrop-blur lg:flex">
            <div className="text-[13px] text-ink-faint">
              <span className="font-display font-semibold text-ink-soft">Sanguo · Strategic Edition</span>
              <span className="mx-2 text-line-strong">/</span>
              武将 · 战法 · 装备 · 赛季
            </div>
            <SearchBox />
          </header>
          <MobileNav />
          <main className="mx-auto min-h-[calc(100vh-56px)] max-w-[1120px] px-4 py-6 sm:px-8 lg:py-10">
            {children}
          </main>
          <footer className="border-t border-line px-8 py-6 text-[11px] leading-relaxed text-ink-faint">
            <p>
              《三国志·战略版 知识库》离线版 · 数据抓取自灵犀互娱官方数据站（sgzzlb.lingxigames.com），
              武将 / 战法 / 装备 / 立绘均已本地化存储，无需联网即可查阅。
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
