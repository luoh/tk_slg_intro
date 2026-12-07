import { asc } from "drizzle-orm";
import { db } from "@/db";
import { generals, teams } from "@/db/schema";
import { TeamListClient } from "@/components/TeamListClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "推荐队伍 · 三国志·战略版 知识库" };

export default async function TeamsPage() {
  const [rows, generalRows] = await Promise.all([
    db.query.teams.findMany({ orderBy: asc(teams.sortOrder) }),
    db.query.generals.findMany({ columns: { id: true, name: true } }),
  ]);
  const generalIds: Record<string, string> = {};
  for (const general of generalRows) generalIds[general.name] = general.id;

  return (
    <div className="fade-up">
      <header className="ink-card book-spine relative mb-6 overflow-hidden rounded-lg px-6 py-6 sm:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-3 -top-9 font-serif text-[150px] font-black leading-none text-bronze/[0.07] sm:right-8">阵</div>
        <div className="relative max-w-[700px]">
          <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-cinnabar">
            卷四 · VOL.04 <span className="h-px w-6 bg-cinnabar/40" /> TEAM ARCHIVE
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-[36px]">推荐队伍<span className="ml-2 text-cinnabar">.</span></h1>
          <p className="mt-2 text-[13px] leading-6 text-ink-soft">
            收录 <strong className="font-display text-cinnabar-deep">{rows.length}</strong> 支推荐阵容，覆盖 {new Set(rows.map((row) => row.seasonCode)).size} 个赛季。
            数据来自<a href="https://sanzhan.slgsim.com/zh-hans/teams/" target="_blank" rel="noopener noreferrer" className="mx-1 text-cinnabar-deep hover:underline">三略库 ↗</a>，含强度、评分、武将、战法、替代与加点。
          </p>
          <p className="mt-2 text-[11px] text-ink-faint">按赛季、强度、国别与兵种筛选，点击卡片查看完整配置。</p>
        </div>
      </header>
      <TeamListClient teams={rows} generalIds={generalIds} />
    </div>
  );
}
