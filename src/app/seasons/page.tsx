import { asc } from "drizzle-orm";
import { db } from "@/db";
import { seasons } from "@/db/schema";
import { IconClock, IconBook, IconFlag } from "@/components/icons";
import seasonChanges from "../../../raw/data/season-changes.json";

export const dynamic = "force-dynamic";

export const metadata = { title: "赛季及剧本列表 · 三国志·战略版 知识库" };

const SOURCE = "https://spacekid.notion.site/sgz-sj?v=77a5a6cfd92e482bb5f60f0782968563";

export default async function SeasonsPage() {
  const rows = await db.query.seasons.findMany({ orderBy: asc(seasons.orderIndex) });
  const regular = rows.filter((row) => row.kind.includes("常规"));
  const pk = rows.filter((row) => !row.kind.includes("常规"));
  const online = rows.filter((row) => row.status === "在线").length;
  const changes = new Map(seasonChanges.seasons.map((item) => [item.code, item]));

  const card = (s: (typeof rows)[number]) => {
    const change = changes.get(s.code);
    const chips = (label: string, values: string[]) =>
      values.length > 0 && (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="shrink-0 font-semibold text-ink-faint">{label}</span>
          {values.map((value) => (
            <span key={value} className="rounded-sm border border-line bg-paper/70 px-1.5 py-0.5 font-semibold text-ink-soft">{value}</span>
          ))}
        </div>
      );
    return (
      <li key={s.code} className="ink-card rounded-lg p-4 transition-colors hover:border-cinnabar/40">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <span className="font-display text-[12px] font-bold tracking-wider text-cinnabar-deep">{s.code}</span>
          <span className="font-display text-[15px] font-bold">{s.name}</span>
          <span className="rounded-sm bg-ink/6 px-2 py-0.5 text-[10px] font-semibold text-ink-soft">{s.kind}</span>
          <span className={`rounded-sm px-2 py-0.5 text-[10px] font-semibold ${s.status === "在线" ? "bg-leaf/12 text-leaf" : "bg-line bg-ink-faint text-ink-soft"}`}>
            {s.status || "未注明"}
          </span>
          <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-ink-faint">
            <IconClock width={12} height={12} /> {s.era}
          </span>
        </div>
        {s.newEvents && (
          <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink-faint">新事件：</span>{s.newEvents}
          </p>
        )}
        {chips("新武将", change?.newGenerals || [])}
        {chips("新传承战法", change?.inheritedTactics || [])}
        {chips("新事件战法", change?.eventTactics || [])}
        {(s.previewUrl || s.introUrl) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-ink-faint">
            {s.previewUrl && <a href={s.previewUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cinnabar-deep">武将战法预告 ↗</a>}
            {s.introUrl && <a href={s.introUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cinnabar-deep">剧本介绍 ↗</a>}
          </div>
        )}
      </li>
    );
  };

  return (
    <div className="fade-up">
      <header className="ink-card book-spine relative mb-8 overflow-hidden rounded-lg px-6 py-6 sm:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-10 font-serif text-[150px] font-black leading-none text-bronze/[0.07] sm:right-8">季</div>
        <div className="relative max-w-[760px]">
          <p className="text-[11px] font-semibold tracking-[0.35em] text-cinnabar">卷五 · VOL.05</p>
          <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">三国志战略版 ｜ 赛季及剧本列表</h1>
          <p className="mt-1.5 text-[13px] leading-6 text-ink-soft">
            按上线时间整理 S1–S29 共 {rows.length} 个赛季与剧本，其中 {online} 个在线。各赛季新增武将、战法与事件已离线保存，数据来自
            <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="mx-1 text-cinnabar-deep hover:underline">太空小孩 · 赛季及剧本 ↗</a>。
          </p>
        </div>
      </header>

      <section className="mb-10">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
          <span className="h-4 w-1 rounded-full bg-cinnabar" />
          常规赛季
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">{regular.map(card)}</ul>
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
          <span className="h-4 w-1 rounded-full bg-bronze" />
          PK 赛季与年度剧本
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">{pk.map(card)}</ul>
        <p className="mt-4 flex flex-wrap items-center gap-2 rounded-md border border-dashed border-line-strong bg-paper-deep/50 px-4 py-3 text-[11.5px] leading-relaxed text-ink-faint">
          <IconFlag width={13} height={13} /> 常规赛季与 PK 赛季按原表顺序排列，年度剧本为 PK 赛季中的独立剧本阶段。
          <IconBook width={13} height={13} className="ml-2" /> 链接指向原表收录的官方预告与剧本介绍。
        </p>
      </section>
    </div>
  );
}
