import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { generals, tactics, teams } from "@/db/schema";
import { localPortrait, localTacticIcon } from "@/lib/types";
import { IconArrowLeft, IconChevron, IconDownload, IconShield } from "@/components/icons";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const team = await db.query.teams.findFirst({ where: eq(teams.id, id), columns: { name: true } });
  return { title: team ? `${team.name} · 推荐队伍` : "推荐队伍" };
}

export default async function TeamDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const team = await db.query.teams.findFirst({ where: eq(teams.id, id) });
  if (!team) notFound();

  const [generalRows, tacticRows, related] = await Promise.all([
    db.query.generals.findMany({ columns: { id: true, name: true } }),
    db.query.tactics.findMany({ columns: { id: true, name: true } }),
    db.query.teams.findMany({
      where: eq(teams.seasonCode, team.seasonCode),
      orderBy: asc(teams.sortOrder),
      limit: 60,
    }),
  ]);
  const generalIds: Record<string, string> = {};
  for (const general of generalRows) generalIds[general.name] = general.id;
  const tacticIds: Record<string, string> = {};
  for (const tactic of tacticRows) tacticIds[tactic.name] = tactic.id;
  const portrait = (name: string) => {
    const generalId = generalIds[name.replace(/SP·/g, "SP")];
    return generalId ? localPortrait(generalId) : "";
  };

  return (
    <div className="fade-up mx-auto max-w-[1000px]">
      <div className="mb-5 flex flex-wrap items-center gap-2 text-[12px] text-ink-faint">
        <Link href="/teams" className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-cinnabar-deep">
          <IconArrowLeft width={15} height={15} /> 返回推荐队伍
        </Link>
        <span className="text-line-strong">/</span>
        <span>{team.seasonCode} · {team.seasonName}</span>
        <span className="text-line-strong">/</span>
        <span className="text-ink-soft">{team.name}</span>
      </div>

      <section className="ink-card book-spine relative overflow-hidden rounded-lg">
        <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-10 font-serif text-[160px] font-black leading-none text-bronze/[0.06]">阵</div>
        <div className="relative flex flex-wrap items-start justify-between gap-5 p-6 sm:p-8">
          <div className="max-w-[650px]">
            <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-cinnabar">
              推荐队伍 · TEAM <span className="h-px w-6 bg-cinnabar/40" /> {team.tier}
            </p>
            <h1 className="mt-2 font-display text-[30px] font-bold leading-tight sm:text-[36px]">{team.name}</h1>
            <p className="mt-2 text-[13px] leading-6 text-ink-soft">{team.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="rounded border border-cinnabar/30 bg-cinnabar/10 px-2.5 py-1 text-cinnabar-deep">{team.tier}</span>
              <span className="rounded border border-bronze/25 bg-bronze/10 px-2.5 py-1 text-bronze">{team.score} 分</span>
              <span className="rounded border border-line bg-paper/60 px-2.5 py-1 text-ink-soft">{team.seasonCode} · {team.seasonName}</span>
              <span className="rounded border border-line bg-paper/60 px-2.5 py-1 text-ink-soft">{team.faction} · {team.troop}</span>
            </div>
          </div>
          <a
            href={team.sourceUrl || "https://sanzhan.slgsim.com/zh-hans/teams/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-paper/60 px-3 py-1.5 text-[11px] font-semibold text-ink-soft hover:border-cinnabar/40 hover:text-cinnabar-deep"
          >
            <IconDownload width={13} height={13} /> 查看原始页面 ↗
          </a>
        </div>
      </section>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {team.members.map((member, index) => {
          const src = portrait(member.name);
          const generalId = generalIds[member.name.replace(/SP·/g, "SP")];
          return (
            <section key={`${member.name}-${index}`} className="ink-card rounded-lg p-5">
              <div className="flex items-center gap-3 border-b border-line pb-4">
                <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-md border border-bronze/30 bg-paper-deep font-display text-xl font-bold text-ink-faint">
                  {src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt={member.name} className="size-full object-cover" />
                  ) : (
                    member.name.slice(0, 1)
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-cinnabar">{member.role}</p>
                  {generalId ? (
                    <Link href={`/generals/${generalId}`} className="mt-1 block truncate font-display text-[18px] font-bold hover:text-cinnabar-deep">
                      {member.name} ↗
                    </Link>
                  ) : (
                    <h2 className="mt-1 truncate font-display text-[18px] font-bold">{member.name}</h2>
                  )}
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {member.tactics.map((tactic, tacticIndex) => {
                  const tacticId = tacticIds[tactic.name];
                  const icon = tacticId ? localTacticIcon(tacticId) : "";
                  return (
                    <div key={`${tactic.name}-${tacticIndex}`} className="flex items-center gap-2.5 rounded-md border border-line bg-paper/60 p-2">
                      <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded border border-line bg-card font-display text-xs font-bold text-ink-faint">
                        {icon ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={icon} alt="" loading="lazy" className="size-full object-cover" />
                        ) : (
                          tactic.name.slice(0, 1)
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        {tacticId ? (
                          <Link href={`/tactics/${tacticId}`} className="block truncate text-[12px] font-semibold hover:text-cinnabar-deep">{tactic.name} ↗</Link>
                        ) : (
                          <span className="block truncate text-[12px] font-semibold">{tactic.name}</span>
                        )}
                        <span className="block text-[10px] text-ink-faint">战法 {tacticIndex + 1}</span>
                      </span>
                      <span className="rounded border border-cinnabar/25 bg-cinnabar/10 px-1.5 py-0.5 text-[10px] font-bold text-cinnabar-deep">{tactic.level || "—"}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 space-y-2 border-t border-line pt-3 text-[12px]">
                <p className="flex items-start gap-2">
                  <span className="shrink-0 font-semibold text-ink-faint">替代</span>
                  <span className="text-ink-soft">{member.alternative || "无记录"}</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="shrink-0 font-semibold text-ink-faint">加点</span>
                  <span className="text-ink-soft">{member.attribute || "无记录"}</span>
                </p>
              </div>
            </section>
          );
        })}
      </div>

      <section className="ink-card mt-5 rounded-lg p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <IconShield width={15} height={15} className="text-cinnabar" />
          <h2 className="font-display text-[16px] font-bold">同赛季其他队伍</h2>
          <Link href="/teams" className="ml-auto inline-flex items-center text-[11px] font-semibold text-ink-faint hover:text-cinnabar-deep">
            查看全部 <IconChevron width={13} height={13} />
          </Link>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {related.filter((item) => item.id !== team.id).slice(0, 10).map((item) => (
            <Link key={item.id} href={`/teams/${item.id}`} className="flex items-center gap-2 rounded-md border border-line bg-paper/60 px-3 py-2 text-[12px] transition-colors hover:border-cinnabar/40">
              <span className="rounded border border-line px-1.5 py-0.5 text-[10px] font-bold text-ink-faint">{item.tier}</span>
              <span className="min-w-0 flex-1 truncate font-semibold">{item.name}</span>
              <span className="shrink-0 font-display font-bold text-cinnabar-deep">{item.score}</span>
            </Link>
          ))}
        </div>
      </section>
      <p className="mt-6 text-[11px] leading-relaxed text-ink-faint">
        阵容数据来自三略库，强度与评分为资料站整理结果；战法、替代与加点按原页面记录展示，实际表现请以游戏内为准。
      </p>
    </div>
  );
}
