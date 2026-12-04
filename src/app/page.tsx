import Link from "next/link";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { db } from "@/db";
import { generals, tactics, equipment } from "@/db/schema";
import { sql } from "drizzle-orm";
import { NAV } from "@/lib/nav";
import { IconDownload, IconBook } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function CoverPage() {
  const [gCount, tCount, eCount, imageCounts] = await Promise.all([
    db.select({ n: sql<number>`count(*)` }).from(generals),
    db.select({ n: sql<number>`count(*)` }).from(tactics),
    db.select({ n: sql<number>`count(*)` }).from(equipment),
    Promise.all(["portraits", "icons", "tactics", "equipment", "equipment-detail"].map(async (folder) => {
      try {
        return (await readdir(path.join(process.cwd(), "public/images", folder))).filter((file) => /\.(png|jpe?g|webp)$/i.test(file)).length;
      } catch {
        return 0;
      }
    })),
  ]);
  const stats = [
    { label: "五星武将", n: gCount[0].n, href: "/generals" },
    { label: "战法词条", n: tCount[0].n, href: "/tactics" },
    { label: "装备词条", n: eCount[0].n, href: "/equipment" },
    { label: "本地图像", n: imageCounts.reduce((sum, count) => sum + count, 0), href: "/equipment" },
  ];

  return (
    <div className="fade-up">
      {/* 封面 */}
      <section className="ink-card book-spine relative overflow-hidden rounded-lg p-8 sm:p-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            background:
              "radial-gradient(600px 300px at 85% -10%, rgba(181,67,44,0.18), transparent 60%), radial-gradient(500px 260px at -10% 110%, rgba(160,118,47,0.16), transparent 60%)",
          }}
        />
        <div className="relative flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-bronze/30 bg-bronze/10 px-3 py-1 text-[11px] font-semibold tracking-widest text-bronze">
              <IconBook width={13} height={13} /> 知 识 库 · 全 离 线 存 档
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              三国志<span className="text-cinnabar">·</span>战略版
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              武将、战法、装备、赛季 —— 一手官方数据整理成的离线图鉴书。
              所有条目与立绘均已下载到本地，断网也能翻阅。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/generals"
                className="rounded-md bg-cinnabar px-5 py-2.5 text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-cinnabar-deep"
              >
                开始翻阅 · 武将列表
              </Link>
              <Link
                href="/tactics"
                className="rounded-md border border-line-strong bg-card px-5 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:border-cinnabar/40 hover:text-cinnabar-deep"
              >
                浏览战法
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="group w-[124px] rounded-lg border border-line bg-paper/70 px-4 py-3.5 transition-colors hover:border-cinnabar/40"
              >
                <p className="font-display text-3xl font-bold text-ink transition-colors group-hover:text-cinnabar">
                  {s.n}
                </p>
                <p className="mt-1 text-[11px] tracking-wider text-ink-faint">{s.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 章节 */}
      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
          <span className="h-4 w-1 rounded-full bg-cinnabar" />
          书 中 章 节
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {NAV.slice(1).map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="ink-card group flex items-center gap-4 rounded-lg p-5 transition-all hover:-translate-y-0.5 hover:border-cinnabar/40"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-paper text-ink-soft transition-colors group-hover:border-cinnabar/40 group-hover:bg-cinnabar group-hover:text-paper">
                  <Icon width={20} height={20} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[15px] font-bold group-hover:text-cinnabar-deep">
                    三国志战略版 ｜ {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-faint">{item.sub}</span>
                </span>
              </Link>
            );
          })}
          <div className="ink-card flex items-center gap-4 rounded-lg border-dashed p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-paper text-ink-faint">
              <IconDownload width={20} height={20} />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[15px] font-bold text-ink-soft">数据如何来</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-ink-faint">
                抓取灵犀互娱官方数据站接口，武将 / 战法 / 装备详情逐条落库，立绘与图标保存在本地。
              </span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
