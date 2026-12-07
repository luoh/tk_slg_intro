"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Team } from "@/lib/types";
import { localPortrait } from "@/lib/types";
import { IconSearch, IconUsers } from "@/components/icons";

const TIERS = ["全部", "T0", "T0.5", "T1", "T1.5", "T2", "T3"] as const;
const FACTIONS = ["全部", "魏国", "蜀国", "吴国", "群雄", "汉室", "混合"] as const;
const TROOPS = ["全部", "骑", "盾", "弓", "枪"] as const;
type SortKey = "default" | "scoreDesc" | "scoreAsc";

const TIER_COLOR: Record<string, string> = {
  T0: "border-cinnabar/40 bg-cinnabar/10 text-cinnabar-deep",
  "T0.5": "border-bronze/40 bg-bronze/10 text-bronze",
  T1: "border-leaf/40 bg-leaf/10 text-leaf",
  "T1.5": "border-lake/40 bg-lake/10 text-lake",
  T2: "border-slate2/40 bg-slate2/10 text-slate2",
  T3: "border-line-strong bg-paper text-ink-faint",
};

export function TeamListClient({ teams, generalIds }: { teams: Team[]; generalIds: Record<string, string> }) {
  const [season, setSeason] = useState("全部");
  const [tier, setTier] = useState<string>("全部");
  const [faction, setFaction] = useState<string>("全部");
  const [troop, setTroop] = useState<string>("全部");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey>("default");

  const seasons = useMemo(() => {
    const seen = new Map<string, string>();
    for (const team of teams) if (!seen.has(team.seasonCode)) seen.set(team.seasonCode, `${team.seasonCode} · ${team.seasonName}`);
    return [...seen.entries()];
  }, [teams]);

  const filtered = useMemo(() => {
    let list = teams.filter((team) => {
      if (season !== "全部" && team.seasonCode !== season) return false;
      if (tier !== "全部" && team.tier !== tier) return false;
      if (faction !== "全部" && team.faction !== faction) return false;
      if (troop !== "全部" && team.troop !== troop) return false;
      if (q) {
        const haystack = [team.name, ...team.members.map((m) => m.name), ...team.members.flatMap((m) => m.tactics.map((t) => t.name))].join(" ");
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    if (sort === "scoreDesc") list = [...list].sort((a, b) => b.score - a.score || a.sortOrder - b.sortOrder);
    if (sort === "scoreAsc") list = [...list].sort((a, b) => a.score - b.score || a.sortOrder - b.sortOrder);
    return list;
  }, [teams, season, tier, faction, troop, q, sort]);

  const reset = () => {
    setSeason("全部");
    setTier("全部");
    setFaction("全部");
    setTroop("全部");
    setQ("");
    setSort("default");
  };

  const chip = (active: boolean) =>
    `rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
      active
        ? "border-cinnabar/50 bg-cinnabar text-paper"
        : "border-line bg-card text-ink-soft hover:border-cinnabar/40 hover:text-cinnabar-deep"
    }`;

  const select = "rounded-md border border-line bg-card px-2 py-1 text-xs font-semibold outline-none focus:border-cinnabar/50";

  const portrait = (name: string) => {
    const id = generalIds[name.replace(/SP·/g, "SP")];
    return id ? localPortrait(id) : "";
  };

  return (
    <div>
      <div className="ink-card mb-5 rounded-lg p-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-ink-faint">强度</span>
            {TIERS.map((value) => (
              <button key={value} onClick={() => setTier(value)} className={chip(tier === value)}>
                {value}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-[11px] font-semibold tracking-wider text-ink-faint">
              赛季
              <select value={season} onChange={(e) => setSeason(e.target.value)} className={`ml-1 ${select}`}>
                <option value="全部">全部赛季</option>
                {seasons.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
              </select>
            </label>
            <label className="text-[11px] font-semibold tracking-wider text-ink-faint">
              国别
              <select value={faction} onChange={(e) => setFaction(e.target.value)} className={`ml-1 ${select}`}>
                {FACTIONS.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="text-[11px] font-semibold tracking-wider text-ink-faint">
              兵种
              <select value={troop} onChange={(e) => setTroop(e.target.value)} className={`ml-1 ${select}`}>
                {TROOPS.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className={select}>
              <option value="default">默认顺序</option>
              <option value="scoreDesc">评分 高 → 低</option>
              <option value="scoreAsc">评分 低 → 高</option>
            </select>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
          <div className="relative w-full max-w-[240px]">
            <IconSearch width={13} height={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索队伍 / 武将 / 战法…"
              className="w-full rounded-md border border-line bg-paper/60 py-1.5 pl-7 pr-2 text-xs outline-none placeholder:text-ink-faint focus:border-cinnabar/50"
            />
          </div>
          <p className="shrink-0 text-xs text-ink-faint">
            共 <span className="font-display font-bold text-cinnabar-deep">{filtered.length}</span> / {teams.length} 支
          </p>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ink-card rounded-lg p-14 text-center">
          <IconUsers width={34} height={34} className="mx-auto text-line-strong" />
          <p className="mt-3 text-sm text-ink-soft">没有符合条件的队伍</p>
          <button onClick={reset} className="mt-4 rounded-md bg-cinnabar px-4 py-2 text-xs font-semibold text-paper hover:bg-cinnabar-deep">
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((team) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              className="ink-card group rounded-lg p-4 transition-all hover:-translate-y-0.5 hover:border-cinnabar/45 hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded border px-2 py-0.5 text-[10px] font-bold ${TIER_COLOR[team.tier] || TIER_COLOR.T3}`}>{team.tier}</span>
                <span className="font-display text-[15px] font-bold text-cinnabar-deep">{team.score} 分</span>
              </div>
              <h3 className="mt-2 truncate font-display text-[17px] font-bold group-hover:text-cinnabar-deep">{team.name}</h3>
              <p className="mt-1 truncate text-[11px] text-ink-faint">
                {team.seasonCode} · {team.seasonName} <span className="mx-1 text-line-strong">/</span> {team.faction} · {team.troop}
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3">
                {team.members.map((member, index) => {
                  const src = portrait(member.name);
                  return (
                    <div key={`${member.name}-${index}`} className="min-w-0 text-center">
                      <div className="mx-auto grid size-11 place-items-center overflow-hidden rounded-full border border-bronze/30 bg-paper-deep font-display text-sm font-bold text-ink-faint">
                        {src ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={src} alt={member.name} loading="lazy" className="size-full object-cover" />
                        ) : (
                          member.name.slice(0, 1)
                        )}
                      </div>
                      <p className="mt-1 truncate text-[11px] font-semibold text-ink-soft">{member.name}</p>
                      <p className="truncate text-[9px] text-ink-faint">{member.role}</p>
                    </div>
                  );
                })}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
