import { asc } from "drizzle-orm";
import { db } from "@/db";
import { generals, tactics } from "@/db/schema";
import { TacticListClient } from "@/components/TacticListClient";

export const dynamic = "force-dynamic";

export const metadata = { title: "战法列表 · 三国志·战略版 知识库" };

export default async function TacticsPage() {
  const [rows, gs] = await Promise.all([
    db.query.tactics.findMany({ orderBy: asc(tactics.id) }),
    db.query.generals.findMany({ orderBy: asc(generals.sortOrder) }),
  ]);
  const generalIndex: Record<string, string> = {};
  for (const g of gs) if (!generalIndex[g.name]) generalIndex[g.name] = g.id;
  const eventCount = rows.filter((t) => t.source === "事件战法").length;
  return (
    <div className="fade-up">
      <header className="mb-6">
        <p className="text-[11px] font-semibold tracking-[0.35em] text-cinnabar">卷二 · VOL.02</p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">三国志战略版 ｜ 战法列表</h1>
        <p className="mt-1.5 text-[13px] text-ink-faint">
          自带战法、传承战法与事件战法全收录（共 209 条），支持按战法类型与战法来源筛选。
        </p>
      </header>
      <TacticListClient tactics={rows} generalIndex={generalIndex} />
    </div>
  );
}
