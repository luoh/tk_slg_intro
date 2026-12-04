import { asc } from "drizzle-orm";
import { db } from "@/db";
import { generals } from "@/db/schema";
import { GeneralListClient } from "@/components/GeneralListClient";

export const dynamic = "force-dynamic";

export const metadata = { title: "武将列表 · 三国志·战略版 知识库" };

export default async function GeneralsPage() {
  const rows = await db.query.generals.findMany({ orderBy: asc(generals.sortOrder) });
  return (
    <div className="fade-up">
      <header className="mb-6">
        <p className="text-[11px] font-semibold tracking-[0.35em] text-cinnabar">卷一 · VOL.01</p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">三国志战略版 ｜ 武将列表</h1>
        <p className="mt-1.5 text-[13px] text-ink-faint">
          已从灵犀互娱官方数据站完整同步 {rows.length} 位五星武将。点击卡片查看属性、适性、战法与列传。
        </p>
      </header>
      <GeneralListClient generals={rows} />
    </div>
  );
}
