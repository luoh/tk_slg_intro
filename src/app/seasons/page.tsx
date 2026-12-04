import { asc } from "drizzle-orm";
import { db } from "@/db";
import { seasons } from "@/db/schema";
import { IconFlag, IconClock, IconBook } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata = { title: "赛季及剧本列表 · 三国志·战略版 知识库" };

export default async function SeasonsPage() {
  const rows = await db.query.seasons.findMany({ orderBy: asc(seasons.orderIndex) });
  const seasonRows = rows.filter((r) => r.kind !== "剧本");
  const scriptRows = rows.filter((r) => r.kind === "剧本");

  return (
    <div className="fade-up">
      <header className="mb-8">
        <p className="text-[11px] font-semibold tracking-[0.35em] text-cinnabar">卷四 · VOL.04</p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">三国志战略版 ｜ 赛季及剧本列表</h1>
        <p className="mt-1.5 text-[13px] text-ink-faint">
          常规赛季 / 争锋赛季的进程脉络，以及开放事件战法的经典剧本一览。
        </p>
      </header>

      <section className="mb-10">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
          <span className="h-4 w-1 rounded-full bg-cinnabar" />
          赛季进程
        </h2>
        <ol className="relative ml-2 border-l-2 border-line-strong/70">
          {seasonRows.map((s) => (
            <li key={s.code} className="relative pb-7 pl-7 last:pb-0">
              <span className="absolute -left-[9px] top-1 grid size-4 place-items-center rounded-full border-2 border-cinnabar bg-paper">
                <span className="size-1.5 rounded-full bg-cinnabar" />
              </span>
              <div className="ink-card rounded-lg p-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-[13px] font-bold tracking-wider text-cinnabar-deep">{s.code}</span>
                  <span className="font-display text-[16px] font-bold">{s.name}</span>
                  <span className="rounded-sm bg-ink/6 px-2 py-0.5 text-[10.5px] font-semibold text-ink-soft">{s.kind}</span>
                  <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-ink-faint">
                    <IconClock width={12} height={12} /> {s.era}
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-md border border-dashed border-line-strong bg-paper-deep/50 px-4 py-3 text-[11.5px] leading-relaxed text-ink-faint">
          赛季周期滚动推进：常规赛季以「群雄割据 → 官渡之战 → 荆襄争乱」为基础循环，后期赛季持续引入新规则
          （如兵战四时的同盟计策）；PK 争锋赛季则为跨服对抗形态。本页收录官方确认的代表赛季。
        </p>
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
          <span className="h-4 w-1 rounded-full bg-bronze" />
          经典剧本（事件）
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {scriptRows.map((s) => (
            <div key={s.code} className="ink-card group rounded-lg p-4 transition-all hover:-translate-y-0.5 hover:border-bronze/50">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-md border border-bronze/30 bg-bronze/10 text-bronze">
                  <IconFlag width={16} height={16} />
                </span>
                <div>
                  <p className="font-display text-[15px] font-bold group-hover:text-cinnabar-deep">{s.name}</p>
                  <p className="text-[10.5px] tracking-wider text-ink-faint">{s.era}</p>
                </div>
                <IconBook width={14} height={14} className="ml-auto text-line-strong" />
              </div>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink-soft">{s.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-md border border-dashed border-line-strong bg-paper-deep/50 px-4 py-3 text-[11.5px] leading-relaxed text-ink-faint">
          剧本赛季以三国名战役为舞台，开放对应战役的事件战法与专属地形；上表为游戏中最具代表性的十场战役。
        </p>
      </section>
    </div>
  );
}
