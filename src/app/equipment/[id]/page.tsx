import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { equipment, generals } from "@/db/schema";
import { EQUIPMENT_SLOT_TONES, localEquipmentDetailImage, splitEquipmentSkills } from "@/lib/equipment";
import { IconArrowLeft, IconChevron, IconDownload, IconScroll } from "@/components/icons";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.query.equipment.findFirst({ where: eq(equipment.id, id), columns: { name: true } });
  return { title: item ? `${item.name} · 装备图鉴` : "装备图鉴" };
}

export default async function EquipmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.query.equipment.findFirst({ where: eq(equipment.id, id) });
  if (!item) notFound();

  const [related, allGenerals] = await Promise.all([
    db.query.equipment.findMany({
      where: and(eq(equipment.slot, item.slot), ne(equipment.id, item.id)),
      orderBy: asc(equipment.id),
      limit: 4,
    }),
    db.query.generals.findMany({ columns: { id: true, name: true }, orderBy: asc(generals.sortOrder) }),
  ]);
  const mentions = allGenerals.filter((general) => item.exclusiveSkillDesc.includes(general.name));
  const normalSkills = splitEquipmentSkills(item.normalSkills);
  const exclusiveNames = item.exclusiveSkill.split("/").map((value) => value.trim()).filter(Boolean);
  const exclusiveEffects = item.exclusiveSkillDesc.split("/").map((value) => value.trim()).filter(Boolean);

  return (
    <div className="fade-up mx-auto max-w-[900px]">
      <div className="mb-5 flex flex-wrap items-center gap-2 text-[12px] text-ink-faint">
        <Link href="/equipment" className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-cinnabar-deep">
          <IconArrowLeft width={15} height={15} /> 返回装备库
        </Link>
        <span className="text-line-strong">/</span>
        <span>{item.slot}</span>
        <span className="text-line-strong">/</span>
        <span className="text-ink-soft">{item.name}</span>
      </div>

      <section className="ink-card book-spine relative overflow-hidden rounded-lg">
        <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-10 font-serif text-[160px] font-black leading-none text-bronze/[0.06]">器</div>
        <div className="relative grid gap-6 p-5 sm:grid-cols-[180px_1fr] sm:p-7">
          <div className="w-full max-w-[180px]">
            <div className="overflow-hidden rounded-md border-[3px] border-bronze/35 bg-paper-deep shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={localEquipmentDetailImage(item.id)} alt={`${item.name}官方图标`} className="aspect-square w-full object-cover" />
            </div>
            <a href={localEquipmentDetailImage(item.id)} download={`${item.name}-装备图标.png`} className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-line bg-paper/60 px-3 py-2 text-[11px] font-semibold text-ink-soft hover:border-cinnabar/40 hover:text-cinnabar-deep">
              <IconDownload width={13} height={13} /> 下载装备图标
            </a>
          </div>
          <div className="self-center">
            <p className="text-[10px] font-bold tracking-[0.3em] text-cinnabar">装备图鉴 · EQUIPMENT</p>
            <h1 className="mt-2 font-display text-[30px] font-bold leading-tight sm:text-[36px]">{item.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className={`rounded border px-2.5 py-1 text-[11px] font-bold ${EQUIPMENT_SLOT_TONES[item.slot] || "border-line bg-paper text-ink-soft"}`}>{item.slot}</span>
              <span className="rounded border border-bronze/25 bg-bronze/10 px-2.5 py-1 text-[11px] font-bold text-bronze">{item.quality}</span>
              <span className="text-[11px] text-ink-faint">官方资料站 · 本地存档</span>
            </div>
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[11px] font-bold tracking-[0.2em] text-ink-faint">装 备 介 绍</p>
              <p className="mt-1.5 text-[14px] leading-7 text-ink-soft">{item.intro || "官网暂无装备介绍。"}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-5 grid gap-5 md:grid-cols-[1.25fr_0.75fr]">
        <section className="ink-card rounded-lg p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-cinnabar" />
            <h2 className="font-display text-[16px] font-bold">专属特技</h2>
            <span className="ml-auto font-display text-[10px] tracking-wider text-ink-faint">EXCLUSIVE</span>
          </div>
          {exclusiveNames.length > 0 ? (
            <div className="mt-4 space-y-3">
              {exclusiveNames.length === exclusiveEffects.length ? exclusiveNames.map((name, index) => (
                <div key={`${name}-${index}`} className="rounded-md border border-cinnabar/15 bg-cinnabar/[0.04] p-4">
                  <p className="font-display text-[15px] font-bold text-cinnabar-deep">{name}</p>
                  <p className="mt-1.5 text-[13px] leading-6 text-ink-soft">{exclusiveEffects[index]}</p>
                </div>
              )) : (
                <div className="rounded-md border border-cinnabar/15 bg-cinnabar/[0.04] p-4">
                  <p className="font-display text-[15px] font-bold text-cinnabar-deep">{item.exclusiveSkill}</p>
                  <p className="mt-1.5 whitespace-pre-line text-[13px] leading-6 text-ink-soft">{item.exclusiveSkillDesc || "官网暂无效果说明。"}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 rounded-md border border-dashed border-line bg-paper/50 p-4 text-[13px] leading-6 text-ink-faint">官网未提供该装备的专属特技记录。</div>
          )}
          {mentions.length > 0 && (
            <div className="mt-4 border-t border-line pt-4">
              <p className="text-[11px] font-semibold text-ink-faint">效果描述中提及的武将</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {mentions.map((general) => (
                  <Link key={general.id} href={`/generals/${general.id}`} className="rounded-md border border-line bg-paper px-2.5 py-1 text-[11px] font-semibold text-ink-soft hover:border-cinnabar/40 hover:text-cinnabar-deep">{general.name} ↗</Link>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="ink-card rounded-lg p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-bronze" />
            <h2 className="font-display text-[16px] font-bold">普通特技</h2>
            <IconScroll width={15} height={15} className="ml-auto text-ink-faint" />
          </div>
          <p className="mt-3 text-[12px] leading-5 text-ink-faint">官网列出的可选普通特技，实际效果以游戏内为准。</p>
          {normalSkills.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {normalSkills.map((skill, index) => <span key={`${skill}-${index}`} className="rounded-md border border-line bg-paper/65 px-3 py-1.5 text-[12px] font-semibold text-ink-soft">{skill}</span>)}
            </div>
          ) : <p className="mt-4 text-[12px] text-ink-faint">官网暂无普通特技记录。</p>}
        </section>
      </div>

      {related.length > 0 && (
        <section className="mt-7">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-cinnabar" />
            <h2 className="font-display text-[16px] font-bold">更多{item.slot}</h2>
            <Link href="/equipment" className="ml-auto inline-flex items-center text-[11px] font-semibold text-ink-faint hover:text-cinnabar-deep">查看全部 <IconChevron width={13} height={13} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {related.map((other) => (
              <Link key={other.id} href={`/equipment/${other.id}`} className="ink-card group flex items-center gap-2.5 rounded-lg p-3 transition-colors hover:border-cinnabar/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={localEquipmentDetailImage(other.id)} alt="" loading="lazy" className="size-11 rounded border border-bronze/25 object-cover" />
                <span className="min-w-0"><span className="block truncate text-[12px] font-bold group-hover:text-cinnabar-deep">{other.name}</span><span className="mt-0.5 block text-[10px] text-ink-faint">{other.quality} · {other.slot}</span></span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <p className="mt-6 text-[11px] leading-relaxed text-ink-faint">资料及图标来自灵犀互娱官方资料站并已保存在本地；游戏内容可能随版本调整，请以游戏内实际效果为准。</p>
    </div>
  );
}
