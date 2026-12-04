import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { generals, tactics } from "@/db/schema";
import { localTacticIcon, formatSeason } from "@/lib/types";
import { QualityBadge, TacticTypeBadge } from "@/components/badges";
import { IconArrowLeft, IconScroll } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function TacticDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await db.query.tactics.findFirst({ where: eq(tactics.id, id) });
  if (!t) notFound();

  const general = t.sourceGeneral
    ? await db.query.generals.findFirst({ where: eq(generals.name, t.sourceGeneral) })
    : undefined;

  const facts: [string, string][] = [
    ["战法目标", t.target || "—"],
    ["兵种限制", t.troopLimit || "无限制"],
    ["战法来源", t.source],
    ["所属赛季", formatSeason(t.season) || "—"],
    [t.source === "事件战法" ? "来源事件" : "来源武将", general ? general.name : t.sourceGeneral || "—"],
  ];

  return (
    <div className="fade-up mx-auto max-w-3xl">
      <Link
        href="/tactics"
        className="mb-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-faint transition-colors hover:text-cinnabar-deep"
      >
        <IconArrowLeft width={15} height={15} /> 返回战法列表
      </Link>

      <div className="ink-card book-spine relative overflow-hidden rounded-lg">
        <div className="flex flex-wrap items-center gap-4 p-6">
          <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-paper-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={localTacticIcon(t.id)} alt={t.name} className="size-full object-cover" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl font-bold">{t.name}</h1>
              <QualityBadge q={t.quality} />
              <TacticTypeBadge type={t.type} />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[11.5px] text-ink-faint">
              {facts.map(([k, v]) => (
                <span key={k}>
                  {k}：<span className="text-ink-soft">{v}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-line bg-paper/50 p-6">
          <h2 className="mb-2 flex items-center gap-2 text-[13px] font-bold tracking-[0.2em] text-ink-faint">
            <IconScroll width={14} height={14} className="text-cinnabar" /> 战 法 效 果
          </h2>
          <p className="text-[14px] leading-8 text-ink">{t.effect}</p>

          {!/^\d+$/.test(t.analysis) && t.analysis && (
            <>
              <h2 className="mb-2 mt-6 text-[13px] font-bold tracking-[0.2em] text-ink-faint">战 法 解 析</h2>
              <p className="whitespace-pre-wrap text-[13px] leading-7 text-ink-soft">{t.analysis}</p>
            </>
          )}
        </div>

        {general && (
          <div className="border-t border-line p-4">
            <Link
              href={`/generals/${general.id}`}
              className="group flex items-center gap-3 rounded-md border border-line bg-card p-3 transition-colors hover:border-cinnabar/40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/icons/${general.id}.png`}
                alt={general.name}
                className="size-10 rounded-md border border-line object-cover"
              />
              <span>
                <span className="block text-[11px] text-ink-faint">「{t.name}」的{general.id && t.source === "自带战法" ? "持有武将" : "传承武将"}</span>
                <span className="font-display text-[14px] font-bold group-hover:text-cinnabar-deep">
                  {general.name} <span className="text-xs font-medium text-ink-faint">（{general.faction} · 统御 {general.cost}）</span>
                </span>
              </span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
