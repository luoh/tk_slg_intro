"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { IconSearch } from "@/components/icons";

type Hit = { kind: "general" | "tactic" | "equipment" | "team"; id: string; name: string; sub: string };

export function SearchBox() {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (q.trim().length < 1) return;
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setHits(data.hits);
          setOpen(true);
        }
      } catch {
        /* 忽略网络错误 */
      }
    }, 220);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const go = (h: Hit) => {
    setOpen(false);
    setQ("");
    router.push(
      h.kind === "general"
        ? `/generals/${h.id}`
        : h.kind === "tactic"
          ? `/tactics/${h.id}`
          : h.kind === "equipment"
            ? `/equipment/${h.id}`
            : `/teams/${h.id}`
    );
  };

  const kindLabel: Record<Hit["kind"], string> = { general: "武将", tactic: "战法", equipment: "装备", team: "队伍" };

  return (
    <div ref={box} className="relative w-full max-w-xs">
      <IconSearch width={14} height={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
      <input
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          if (!e.target.value.trim()) {
            setHits(null);
            setOpen(false);
          }
        }}
        onFocus={() => hits && hits.length > 0 && setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && hits && hits.length > 0) go(hits[0]);
          if (e.key === "Escape") setOpen(false);
        }}
        placeholder="搜索武将 / 战法 / 装备 / 队伍…"
        className="w-full rounded-md border border-line bg-card py-1.5 pl-8 pr-3 text-[13px] outline-none transition-colors placeholder:text-ink-faint focus:border-cinnabar/50"
      />
      {open && hits && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-md border border-line bg-card shadow-lg fade-up">
          {hits.length === 0 ? (
            <p className="px-4 py-3 text-xs text-ink-faint">未找到「{q}」相关条目</p>
          ) : (
            <ul className="max-h-80 overflow-y-auto py-1">
              {hits.map((h) => (
                <li key={h.kind + h.id}>
                  <button onClick={() => go(h)} className="flex w-full items-center gap-2.5 px-3 py-2 text-left hover:bg-cinnabar/8">
                    <span className="shrink-0 rounded-sm bg-ink/8 px-1.5 py-0.5 text-[10px] font-semibold text-ink-soft">
                      {kindLabel[h.kind]}
                    </span>
                    <span className="truncate text-[13px] font-medium">{h.name}</span>
                    <span className="ml-auto shrink-0 truncate pl-2 text-[11px] text-ink-faint">{h.sub}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
