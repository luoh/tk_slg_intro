import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq, like } from "drizzle-orm";
import { db } from "@/db";
import { equipment, generals } from "@/db/schema";
import { FactionBadge, Stars, TagChips, AttrBars } from "@/components/badges";
import { localPortrait, formatSeason, type Tactic } from "@/lib/types";
import { localEquipmentDetailImage } from "@/lib/equipment";
import { IconArrowLeft, IconScroll, IconShield, IconDownload, IconChevron } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function GeneralDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = await db.query.generals.findFirst({ where: eq(generals.id, id) });
  if (!g) notFound();

  const [allTactics, relatedEquipment] = await Promise.all([
    db.query.tactics.findMany(),
    db.query.equipment.findMany({
      where: like(equipment.exclusiveSkillDesc, `%${g.name}%`),
      orderBy: asc(equipment.id),
    }),
  ]);
  const findTactic = (name: string) => allTactics.find((t) => t.name === name);
  const innate = g.innateTactic ? findTactic(g.innateTactic) : undefined;
  const legacy = g.legacyTactic ? findTactic(g.legacyTactic) : undefined;

  const aptList: [string, string][] = [
    ["骑兵", g.aptCavalry],
    ["盾兵", g.aptShield],
    ["弓兵", g.aptArchery],
    ["枪兵", g.aptSpear],
    ["器械", g.aptSiege],
  ];
  const aptColor = (v: string) =>
    v === "S" ? "text-bronze" : v === "A" ? "text-leaf" : v === "B" ? "text-slate2" : "text-ink-faint";

  return (
    <div className="fade-up">
      <Link
        href="/generals"
        className="mb-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-faint transition-colors hover:text-cinnabar-deep"
      >
        <IconArrowLeft width={15} height={15} /> 返回武将列表
      </Link>

      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* 立绘 */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="ink-card overflow-hidden rounded-lg">
            <div className="relative bg-paper-deep">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={localPortrait(g.id)} alt={`${g.name}立绘`} className="w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/80 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="font-display text-3xl font-bold text-paper drop-shadow">{g.name}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Stars n={g.stars} />
                    <span className="text-[11px] font-semibold text-paper/85">{g.cost} 统御</span>
                  </div>
                </div>
                <FactionBadge faction={g.faction} className="size-8 text-[15px]" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-line bg-paper/60 px-4 py-2.5">
              <span className="text-[11px] text-ink-faint">官方原画 · 已本地化</span>
              <a
                href={localPortrait(g.id)}
                download={`${g.name}-立绘.png`}
                className="inline-flex items-center gap-1 rounded-md border border-line bg-card px-2.5 py-1 text-[11px] font-semibold text-ink-soft transition-colors hover:border-cinnabar/40 hover:text-cinnabar-deep"
              >
                <IconDownload width={12} height={12} /> 下载立绘
              </a>
            </div>
          </div>

          <div className="ink-card mt-4 rounded-lg p-4">
            <h3 className="mb-3 flex items-center gap-2 text-[13px] font-bold">
              <IconShield width={15} height={15} className="text-cinnabar" /> 兵种适性
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {aptList.map(([label, v]) => (
                <div key={label} className="text-center">
                  <p className="text-[10px] text-ink-faint">{label}</p>
                  <span
                    className={`mt-1 inline-flex h-7 w-full items-center justify-center rounded-md border border-line bg-paper/60 font-display text-[15px] font-bold ${aptColor(v)}`}
                  >
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧内容 */}
        <div className="min-w-0 space-y-5">
          <div className="ink-card book-spine relative rounded-lg p-5">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl font-bold">{g.name}</h1>
              <FactionBadge faction={g.faction} className="size-7 text-[14px]" />
              <span className="text-xs text-ink-faint">{g.stars} 星武将</span>
              <span className="rounded-md bg-ink/6 px-2 py-0.5 font-display text-xs font-bold">统御 {g.cost}</span>
              {g.season && (
                <span className="rounded-md bg-cinnabar/10 px-2 py-0.5 text-xs font-bold text-cinnabar-deep">
                  {formatSeason(g.season)} 登场
                </span>
              )}
              <TagChips tags={g.tags} />
            </div>
            <div className="mt-5">
              <AttrBars general={g} />
              <p className="mt-3 text-right text-[10px] text-ink-faint">1 级基础属性 · 官方数据</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TacticCard title="自带战法" name={g.innateTactic} desc={g.innateTacticDesc} tactic={innate} />
            <TacticCard title="传承战法" name={g.legacyTactic} desc={g.legacyTacticDesc} tactic={legacy} />
          </div>

          {relatedEquipment.length > 0 && (
            <section className="ink-card rounded-lg p-5">
              <h2 className="mb-1 flex items-center gap-2 font-display text-[15px] font-bold">
                <IconChevron width={15} height={15} className="text-cinnabar" /> 相关装备
              </h2>
              <p className="mb-3 text-[11px] text-ink-faint">官网装备特技描述中提及{g.name}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {relatedEquipment.map((item) => (
                  <Link key={item.id} href={`/equipment/${item.id}`} className="group flex items-center gap-3 rounded-md border border-line bg-paper/50 p-2.5 transition-colors hover:border-cinnabar/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={localEquipmentDetailImage(item.id)} alt="" loading="lazy" className="size-11 rounded border border-bronze/25 object-cover" />
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold group-hover:text-cinnabar-deep">{item.name}</span>
                      <span className="mt-0.5 block truncate text-[11px] text-ink-faint">{item.exclusiveSkill || item.slot}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {g.bonds.length > 0 && (
            <section className="ink-card rounded-lg p-5">
              <h2 className="mb-4 flex items-center gap-2 font-display text-[15px] font-bold">
                <IconChevron width={15} height={15} className="text-cinnabar" /> 缘分组合
              </h2>
              <ul className="space-y-3">
                {g.bonds.map((b, i) => (
                  <li key={i} className="rounded-md border border-line bg-paper/50 p-3.5">
                    <p className="text-[13px] font-bold text-cinnabar-deep">{b.name}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">{b.desc}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="ink-card rounded-lg p-5">
            <h2 className="mb-3 flex items-center gap-2 font-display text-[15px] font-bold">
              <IconScroll width={15} height={15} className="text-cinnabar" /> 列 传
            </h2>
            <p className="whitespace-pre-wrap text-[13px] leading-7 text-ink-soft">{g.bio}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

function TacticCard({
  title,
  name,
  desc,
  tactic,
}: {
  title: string;
  name: string;
  desc: string;
  tactic?: Tactic;
}) {
  return (
    <div className="ink-card rounded-lg p-4">
      <p className="text-[11px] font-semibold tracking-[0.25em] text-ink-faint">{title}</p>
      <div className="mt-1.5 flex items-center gap-2">
        <span className="font-display text-lg font-bold text-cinnabar-deep">{name || "—"}</span>
        {tactic && (
          <span className="rounded-sm bg-ink/8 px-1.5 py-px text-[10.5px] font-semibold text-ink-soft">{tactic.type}</span>
        )}
        {tactic && (
          <Link href={`/tactics/${tactic.id}`} className="ml-auto text-[11.5px] font-semibold text-cinnabar hover:underline">
            查看详情
          </Link>
        )}
      </div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{desc}</p>
    </div>
  );
}
