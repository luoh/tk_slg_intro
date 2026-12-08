"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Tactic } from "@/lib/types";
import { localTacticIcon } from "@/lib/types";
import { QualityBadge, TacticTypeBadge } from "@/components/badges";
import { IconSearch, IconScroll } from "@/components/icons";

const TYPES = ["全部", "指挥", "主动", "突击", "被动", "内政", "战前", "普攻", "阵法", "兵种"] as const;
const SOURCES = ["全部", "自带战法", "传承战法", "事件战法"] as const;

const SOURCE_BADGE: Record<string, string> = {
  自带战法: "bg-bronze/12 text-bronze",
  传承战法: "bg-slate2/12 text-slate2",
  事件战法: "bg-cinnabar/12 text-cinnabar border border-cinnabar/25",
};

export function TacticListClient({
  tactics,
  generalIndex,
}: {
  tactics: Tactic[];
  generalIndex: Record<string, string>;
}) {
  const router = useRouter();
  const [type, setType] = useState("全部");
  const [source, setSource] = useState("全部");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return tactics.filter((t) => {
      if (type !== "全部" && t.type !== type) return false;
      if (source !== "全部" && t.source !== source) return false;
      if (q && !t.name.includes(q) && !t.sourceGeneral.includes(q) && !t.effect.includes(q)) return false;
      return true;
    });
  }, [tactics, type, source, q]);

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
            <span className="text-[11px] font-semibold tracking-wider text-ink-faint">类型</span>
            {TYPES.map((t) => (
              <button key={t} onClick={() => setType(t)} className={chip(type === t)}>
                {t}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-ink-faint">来源</span>
            {SOURCES.map((s) => (
              <button key={s} onClick={() => setSource(s)} className={chip(source === s)}>
                {s}
              </button>
            ))}
          </div>
          <div className="relative ml-auto w-full max-w-[220px]">
            <IconSearch width={13} height={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索战法 / 来源武将…"
              className="w-full rounded-md border border-line bg-paper/60 py-1.5 pl-7 pr-2 text-xs outline-none placeholder:text-ink-faint focus:border-cinnabar/50"
            />
          </div>
        </div>
        <p className="mt-3 border-t border-line pt-2.5 text-xs text-ink-faint">
          共 <span className="font-display font-bold text-cinnabar-deep">{filtered.length}</span> / {tactics.length} 条战法
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="ink-card rounded-lg p-14 text-center">
          <IconScroll width={34} height={34} className="mx-auto text-line-strong" />
          <p className="mt-3 text-sm text-ink-soft">没有符合条件的战法</p>
          <button
            onClick={() => {
              setType("全部");
              setSource("全部");
              setQ("");
            }}
            className="mt-4 rounded-md bg-cinnabar px-4 py-2 text-xs font-semibold text-paper hover:bg-cinnabar-deep"
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {filtered.map((t) => (
            <li key={t.id}>
              <div
                role="link"
                tabIndex={0}
                onClick={() => router.push(`/tactics/${t.id}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    router.push(`/tactics/${t.id}`);
                  }
                }}
                className="ink-card group flex cursor-pointer items-start gap-3.5 rounded-lg p-3.5 transition-all hover:-translate-y-px hover:border-cinnabar/45"
              >
                <span className="mt-0.5 grid size-11 shrink-0 place-items-center overflow-hidden rounded-md border border-line bg-paper-deep">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={localTacticIcon(t.id)} alt={t.name} loading="lazy" className="size-full object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15px] font-bold group-hover:text-cinnabar-deep">{t.name}</span>
                    <QualityBadge q={t.quality} />
                    <TacticTypeBadge type={t.type} />
                    <span
                      className={`rounded-sm px-1.5 py-px text-[10.5px] font-semibold ${
                        SOURCE_BADGE[t.source] ?? "bg-slate2/12 text-slate2"
                      }`}
                    >
                      {t.source}
                    </span>
                    {t.season && <span className="text-[10.5px] text-ink-faint">{t.season}</span>}
                  </span>
                  <span className="mt-1 block text-[12.5px] leading-relaxed text-ink-soft [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
                    {t.effect}
                  </span>
                  <span className="mt-1 block text-[11px] text-ink-faint">
                    目标：{t.target || "—"}
                    {t.sourceGeneral && (
                      <>
                        {t.source === "事件战法" ? " · 来源事件：" : " · 来源武将："}
                        {generalIndex[t.sourceGeneral] ? (
                          <Link
                            href={`/generals/${generalIndex[t.sourceGeneral]}`}
                            onClick={(e) => e.stopPropagation()}
                            className="font-semibold text-cinnabar hover:underline"
                          >
                            {t.sourceGeneral}
                          </Link>
                        ) : (
                          <span className="font-semibold text-ink-soft">{t.sourceGeneral}</span>
                        )}
                      </>
                    )}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
