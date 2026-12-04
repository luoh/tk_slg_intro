import { FACTION_COLOR, APT_COLOR, TACTIC_TYPE_COLOR } from "@/lib/types";
import type { General } from "@/lib/types";
import { IconStar } from "@/components/icons";

export type AptShape = Pick<General, "aptCavalry" | "aptShield" | "aptArchery" | "aptSpear" | "aptSiege">;

export function FactionBadge({ faction, className = "" }: { faction: string; className?: string }) {
  return (
    <span
      className={`inline-flex size-6 items-center justify-center rounded-sm border text-[13px] font-bold ${FACTION_COLOR[faction] ?? FACTION_COLOR.群} ${className}`}
    >
      {faction}
    </span>
  );
}

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="inline-flex items-center gap-px text-bronze" title={`${n} 星`}>
      {Array.from({ length: n }).map((_, i) => (
        <IconStar key={i} width={11} height={11} />
      ))}
    </span>
  );
}

export function TagChips({ tags }: { tags: string }) {
  if (!tags) return null;
  return (
    <span className="inline-flex flex-wrap gap-1">
      {tags
        .split(",")
        .filter(Boolean)
        .map((t) => (
          <span key={t} className="rounded-sm bg-ink/8 px-1.5 py-px text-[10.5px] font-semibold text-ink-soft">
            {t}
          </span>
        ))}
    </span>
  );
}

const APTS: [string, string][] = [
  ["骑", "aptCavalry"],
  ["盾", "aptShield"],
  ["弓", "aptArchery"],
  ["枪", "aptSpear"],
  ["械", "aptSiege"],
];

export function AptRow({ general, size = "sm" }: { general: AptShape; size?: "sm" | "md" }) {
  return (
    <span className="inline-flex gap-1">
      {APTS.map(([label, key]) => {
        const v = (general[key as keyof AptShape] as string) || "C";
        return (
          <span
            key={key}
            className={`inline-flex items-center justify-center rounded-sm border font-display font-semibold ${APT_COLOR[v] ?? APT_COLOR.C} ${
              size === "md" ? "h-6 w-8 text-[13px]" : "h-5 w-7 text-[11px]"
            }`}
            title={`${label}兵适性 ${v}`}
          >
            {v}
          </span>
        );
      })}
    </span>
  );
}

export function TacticTypeBadge({ type }: { type: string }) {
  return (
    <span className={`rounded-sm px-1.5 py-px text-[11px] font-semibold ${TACTIC_TYPE_COLOR[type] ?? "bg-ink/8 text-ink-soft"}`}>
      {type}
    </span>
  );
}

export function QualityBadge({ q }: { q: string }) {
  const map: Record<string, string> = {
    S: "bg-cinnabar/12 text-cinnabar border border-cinnabar/30",
    A: "bg-lake/12 text-lake border border-lake/30",
    B: "bg-ink/8 text-ink-soft border border-ink/15",
  };
  return (
    <span className={`inline-flex h-5 min-w-5 items-center justify-center rounded-sm px-1 font-display text-[12px] font-bold ${map[q] ?? map.B}`}>
      {q}
    </span>
  );
}

const ATTRS: [string, string, string][] = [
  ["武力", "power", "text-cinnabar"],
  ["智力", "intel", "text-lake"],
  ["统率", "lead", "text-leaf"],
  ["速度", "speed", "text-bronze"],
  ["政治", "politics", "text-clay"],
  ["魅力", "charm", "text-cinnabar-deep"],
];

export function AttrBars({ general }: { general: Pick<General, "power" | "intel" | "lead" | "speed" | "politics" | "charm"> }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
      {ATTRS.map(([label, key, color]) => {
        const v = (general[key as keyof Pick<General, "power" | "intel" | "lead" | "speed" | "politics" | "charm">] as number) ?? 0;
        const pct = Math.min(100, (v / 120) * 100);
        return (
          <div key={key} className="flex items-center gap-2.5">
            <span className="w-7 shrink-0 text-[12px] text-ink-soft">{label}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/8">
              <div
                className={`bar-grow h-full rounded-full ${color} bg-current/80`}
                style={{ width: `${pct}%`, background: "currentColor", opacity: 0.75 }}
              />
            </div>
            <span className="w-7 shrink-0 text-right font-display text-[13px] font-semibold">{v}</span>
          </div>
        );
      })}
    </div>
  );
}
