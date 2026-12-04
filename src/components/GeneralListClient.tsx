"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { General } from "@/lib/types";
import { formatSeason } from "@/lib/types";
import { FactionBadge, Stars, AptRow, TagChips } from "@/components/badges";
import { localPortrait } from "@/lib/types";
import { IconSearch, IconSwords } from "@/components/icons";

const FACTIONS = ["全部", "魏", "蜀", "吴", "群"] as const;
const TAGS = ["全部", "武", "谋", "战", "辅", "控", "盾", "医", "魅", "政", "蛮", "仙", "兼", "黄"] as const;
type SortKey = "default" | "costDesc" | "costAsc";

export function GeneralListClient({ generals }: { generals: General[] }) {
  const [faction, setFaction] = useState<string>("全部");
  const [tag, setTag] = useState<string>("全部");
  const [cost, setCost] = useState<number | "all">("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey>("default");

  const filtered = useMemo(() => {
    let list = generals.filter((g) => {
      if (faction !== "全部" && g.faction !== faction) return false;
      if (tag !== "全部" && !g.tags.split(",").includes(tag)) return false;
      if (cost !== "all" && g.cost !== cost) return false;
      if (q && !g.name.includes(q) && !g.innateTactic.includes(q) && !g.legacyTactic.includes(q)) return false;
      return true;
    });
    if (sort === "costDesc") list = [...list].sort((a, b) => b.cost - a.cost || a.sortOrder - b.sortOrder);
    if (sort === "costAsc") list = [...list].sort((a, b) => a.cost - b.cost || a.sortOrder - b.sortOrder);
    return list;
  }, [generals, faction, tag, cost, q, sort]);

  const reset = () => {
    setFaction("全部");
    setTag("全部");
    setCost("all");
    setQ("");
    setSort("default");
  };

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
      active
        ? "border-cinnabar/50 bg-cinnabar text-paper"
        : "border-line bg-card text-ink-soft hover:border-cinnabar/40 hover:text-cinnabar-deep"
    }`;

  return (
    <div>
      <div className="ink-card mb-5 rounded-lg p-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-ink-faint">阵营</span>
            {FACTIONS.map((f) => (
              <button key={f} onClick={() => setFaction(f)} className={chip(faction === f)}>
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-ink-faint">统御</span>
            {(["all", 3, 4, 5, 6, 7] as const).map((c) => (
              <button key={String(c)} onClick={() => setCost(c)} className={chip(cost === c)}>
                {c === "all" ? "全部" : c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-ink-faint">标签</span>
            <select
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="rounded-md border border-line bg-card px-2 py-1 text-xs font-semibold outline-none focus:border-cinnabar/50"
            >
              {TAGS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-md border border-line bg-card px-2 py-1 text-xs font-semibold outline-none focus:border-cinnabar/50"
            >
              <option value="default">默认顺序</option>
              <option value="costDesc">统御 高 → 低</option>
              <option value="costAsc">统御 低 → 高</option>
            </select>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
          <div className="relative w-full max-w-[220px]">
            <IconSearch width={13} height={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索武将 / 战法名…"
              className="w-full rounded-md border border-line bg-paper/60 py-1.5 pl-7 pr-2 text-xs outline-none placeholder:text-ink-faint focus:border-cinnabar/50"
            />
          </div>
          <p className="shrink-0 text-xs text-ink-faint">
            共 <span className="font-display font-bold text-cinnabar-deep">{filtered.length}</span> / {generals.length} 位
          </p>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ink-card rounded-lg p-14 text-center">
          <IconSwords width={34} height={34} className="mx-auto text-line-strong" />
          <p className="mt-3 text-sm text-ink-soft">没有符合条件的武将</p>
          <button onClick={reset} className="mt-4 rounded-md bg-cinnabar px-4 py-2 text-xs font-semibold text-paper hover:bg-cinnabar-deep">
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 xl:grid-cols-4">
          {filtered.map((g) => (
            <Link
              key={g.id}
              href={`/generals/${g.id}`}
              className="ink-card group overflow-hidden rounded-lg transition-all hover:-translate-y-1 hover:border-cinnabar/45 hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-paper-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={localPortrait(g.id)}
                  alt={g.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/75 to-transparent" />
                <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between">
                  <div>
                    <p className="font-display text-[17px] font-bold text-paper drop-shadow">{g.name}</p>
                    <div className="mt-0.5">
                      <Stars n={g.stars} />
                    </div>
                  </div>
                  <span className="rounded-sm bg-paper/90 px-1.5 py-0.5 font-display text-[11px] font-bold text-ink">
                    {g.cost} 御
                  </span>
                </div>
                {g.season && (
                  <span className="absolute right-2 top-2 rounded-sm bg-cinnabar/90 px-1.5 py-0.5 text-[10px] font-bold text-paper">
                    {formatSeason(g.season)}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <span className="flex items-center gap-1.5">
                  <FactionBadge faction={g.faction} />
                  <TagChips tags={g.tags} />
                </span>
                <AptRow general={g} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
