"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Equipment } from "@/lib/types";
import { EQUIPMENT_SLOT_TONES, localEquipmentDetailImage, splitEquipmentSkills } from "@/lib/equipment";
import { IconSearch, IconSword2, IconShield, IconHorse, IconGem, IconChevron } from "@/components/icons";

const SLOTS = [
  { key: "武器", en: "WEAPONS", icon: IconSword2 },
  { key: "防具", en: "ARMOR", icon: IconShield },
  { key: "坐骑", en: "MOUNTS", icon: IconHorse },
  { key: "宝物", en: "TREASURES", icon: IconGem },
] as const;

function EquipmentImage({ item, className = "" }: { item: Equipment; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-md border border-bronze/25 bg-paper-deep ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={localEquipmentDetailImage(item.id)} alt="" loading="lazy" className="h-full w-full object-cover" />
    </span>
  );
}

function SkillPills({ value, limit }: { value: string; limit?: number }) {
  const skills = splitEquipmentSkills(value);
  if (skills.length === 0) return <span className="text-xs text-ink-faint">官网暂无记录</span>;
  const shown = limit ? skills.slice(0, limit) : skills;
  return (
    <span className="flex flex-wrap gap-1">
      {shown.map((skill, index) => (
        <span key={`${skill}-${index}`} className="rounded border border-line bg-paper/80 px-1.5 py-0.5 text-[10.5px] text-ink-soft">
          {skill}
        </span>
      ))}
      {limit && skills.length > limit && (
        <span className="px-1 py-0.5 text-[10.5px] text-ink-faint">+{skills.length - limit}</span>
      )}
    </span>
  );
}

function SlotBadge({ slot }: { slot: string }) {
  return (
    <span className={`inline-flex rounded border px-2 py-0.5 text-[11px] font-semibold ${EQUIPMENT_SLOT_TONES[slot] || "border-line bg-paper text-ink-soft"}`}>
      {slot}
    </span>
  );
}

export function EquipmentTable({ equipment }: { equipment: Equipment[] }) {
  const [slot, setSlot] = useState("全部");
  const [quality, setQuality] = useState("全部");
  const [query, setQuery] = useState("");
  const [onlyExclusive, setOnlyExclusive] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const item of equipment) result[item.slot] = (result[item.slot] || 0) + 1;
    return result;
  }, [equipment]);

  const qualities = useMemo(() => [...new Set(equipment.map((item) => item.quality).filter(Boolean))], [equipment]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return equipment.filter((item) => {
      if (slot !== "全部" && item.slot !== slot) return false;
      if (quality !== "全部" && item.quality !== quality) return false;
      if (onlyExclusive && !item.exclusiveSkill) return false;
      if (!q) return true;
      return [item.name, item.intro, item.exclusiveSkill, item.exclusiveSkillDesc, item.normalSkills]
        .some((value) => value.toLowerCase().includes(q));
    });
  }, [equipment, slot, quality, query, onlyExclusive]);
  const compared = selected.map((id) => equipment.find((item) => item.id === id)).filter((item): item is Equipment => Boolean(item));

  const toggleCompare = (id: string) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : current.length < 3 ? [...current, id] : current,
    );
  };
  const reset = () => {
    setSlot("全部");
    setQuality("全部");
    setQuery("");
    setOnlyExclusive(false);
  };
  const actions = (item: Equipment) => {
    const isSelected = selected.includes(item.id);
    const isFull = selected.length >= 3 && !isSelected;
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={`/equipment/${item.id}`}
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-cinnabar-deep hover:underline"
          aria-label={`查看${item.name}详情`}
        >
          查看详情 <IconChevron width={13} height={13} />
        </Link>
        <button
          type="button"
          aria-pressed={isSelected}
          aria-label={`${isSelected ? "移除" : "加入"}${item.name}对比`}
          disabled={isFull}
          onClick={() => toggleCompare(item.id)}
          className={`rounded border px-2 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cinnabar ${
            isSelected
              ? "border-cinnabar/35 bg-cinnabar/10 text-cinnabar-deep"
              : "border-line bg-card text-ink-soft hover:border-cinnabar/35 hover:text-cinnabar-deep disabled:cursor-not-allowed disabled:opacity-40"
          }`}
          title={isFull ? "最多同时对比三件装备" : undefined}
        >
          {isSelected ? "✓ 已选" : "+ 对比"}
        </button>
      </div>
    );
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="按装备类型筛选">
        {SLOTS.map(({ key, en, icon: Icon }) => {
          const active = slot === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => setSlot(active ? "全部" : key)}
              className={`ink-card group flex min-w-0 items-center gap-3 rounded-lg p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cinnabar sm:p-4 ${
                active ? "border-cinnabar/50 bg-cinnabar/[0.07]" : "hover:-translate-y-0.5 hover:border-bronze/50"
              }`}
            >
              <span className={`grid size-10 shrink-0 place-items-center rounded-md border ${EQUIPMENT_SLOT_TONES[key]}`}>
                <Icon width={19} height={19} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-bold">{key}</span>
                <span className="block font-display text-[9px] tracking-[0.13em] text-ink-faint">{en}</span>
              </span>
              <span className="font-display text-xl font-bold text-ink-soft">{counts[key] || 0}</span>
            </button>
          );
        })}
      </div>

      <div className="ink-card mt-5 rounded-lg p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[190px] flex-1">
            <label htmlFor="equipment-search" className="mb-1.5 block text-[11px] font-semibold tracking-wider text-ink-faint">
              搜索装备、特技或武将
            </label>
            <div className="relative">
              <IconSearch width={15} height={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input
                id="equipment-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="例如：青龙偃月刀、关羽、武圣"
                className="w-full rounded-md border border-line bg-paper/50 py-2 pl-9 pr-3 text-[13px] outline-none placeholder:text-ink-faint focus:border-cinnabar/50"
              />
            </div>
          </div>
          <div className="w-[125px]">
            <label htmlFor="equipment-quality" className="mb-1.5 block text-[11px] font-semibold tracking-wider text-ink-faint">装备品质</label>
            <select
              id="equipment-quality"
              value={quality}
              onChange={(event) => setQuality(event.target.value)}
              className="w-full rounded-md border border-line bg-paper/50 px-3 py-2 text-[13px] text-ink outline-none focus:border-cinnabar/50"
            >
              <option value="全部">全部品质</option>
              {qualities.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </div>
          <label className="flex min-h-[37px] cursor-pointer items-center gap-2 rounded-md border border-line bg-paper/50 px-3 text-xs font-medium text-ink-soft">
            <input type="checkbox" checked={onlyExclusive} onChange={(event) => setOnlyExclusive(event.target.checked)} className="accent-[#b5432c]" />
            仅看专属特技
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <button
            type="button"
            onClick={() => setSlot("全部")}
            aria-pressed={slot === "全部"}
            className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
              slot === "全部" ? "border-cinnabar/35 bg-cinnabar text-paper" : "border-line bg-card text-ink-soft hover:border-cinnabar/40"
            }`}
          >
            全部装备
          </button>
          {slot !== "全部" && <span className="rounded-full bg-paper-deep px-3 py-1 text-[11px] text-ink-soft">{slot}</span>}
          <span aria-live="polite" className="ml-auto text-xs text-ink-faint">
            显示 <strong className="font-display text-cinnabar-deep">{filtered.length}</strong> / {equipment.length} 件
          </span>
          {(slot !== "全部" || quality !== "全部" || query || onlyExclusive) && (
            <button type="button" onClick={reset} className="ml-1 text-xs font-semibold text-cinnabar-deep hover:underline">清除筛选</button>
          )}
        </div>
      </div>

      {compared.length > 0 && (
        <section id="equipment-compare" className="ink-card mt-5 scroll-mt-32 rounded-lg p-4 sm:p-5" aria-label="已选择的装备对比">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-cinnabar" />
            <h2 className="font-display text-[15px] font-bold">装备特技对比</h2>
            <span className="rounded-full bg-cinnabar/10 px-2 py-0.5 text-[11px] font-semibold text-cinnabar-deep">{compared.length} / 3</span>
            <span className="text-[11px] text-ink-faint">可选择最多三件装备并排查看</span>
            <button type="button" onClick={() => setSelected([])} className="ml-auto text-xs text-ink-faint hover:text-cinnabar-deep">清空对比</button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {compared.map((item) => (
              <article key={item.id} className="rounded-md border border-line bg-paper/45 p-3.5">
                <div className="flex items-center gap-3">
                  <EquipmentImage item={item} className="size-12" />
                  <div className="min-w-0 flex-1">
                    <Link href={`/equipment/${item.id}`} className="font-display text-[14px] font-bold hover:text-cinnabar-deep">{item.name}</Link>
                    <p className="mt-0.5 text-[11px] text-ink-faint">{item.quality} · {item.slot}</p>
                  </div>
                  <button type="button" onClick={() => toggleCompare(item.id)} aria-label={`从对比移除${item.name}`} className="rounded p-1 text-ink-faint hover:bg-paper-deep hover:text-cinnabar-deep">✕</button>
                </div>
                <div className="mt-3 border-t border-line pt-3">
                  <p className="text-[10px] font-bold tracking-wider text-ink-faint">专属特技</p>
                  <p className="mt-1 text-[13px] font-bold text-cinnabar-deep">{item.exclusiveSkill || "官网暂无记录"}</p>
                  {item.exclusiveSkillDesc && <p className="mt-1 whitespace-pre-line text-[12px] leading-5 text-ink-soft">{item.exclusiveSkillDesc.replaceAll("/", "\n")}</p>}
                  <p className="mb-1.5 mt-3 text-[10px] font-bold tracking-wider text-ink-faint">普通特技</p>
                  <SkillPills value={item.normalSkills} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="mb-3 mt-7 flex items-center gap-2">
        <span className="h-4 w-1 rounded-full bg-cinnabar" />
        <h2 className="font-display text-[16px] font-bold">{slot === "全部" ? "全部装备" : `${slot}图鉴`}</h2>
        <span className="font-display text-[11px] tracking-wider text-ink-faint">EQUIPMENT INDEX</span>
        <span className="ml-auto text-[11px] text-ink-faint">可加入对比，点击查看完整资料</span>
      </div>

      {filtered.length === 0 ? (
        <div className="ink-card rounded-lg px-6 py-14 text-center">
          <IconSearch width={28} height={28} className="mx-auto text-line-strong" />
          <p className="mt-3 text-sm font-semibold text-ink-soft">没有找到符合条件的装备</p>
          <p className="mt-1 text-xs text-ink-faint">试试其他名称、特技或筛选条件。</p>
          <button type="button" onClick={reset} className="mt-4 rounded-md border border-line bg-paper px-4 py-2 text-xs font-semibold text-cinnabar-deep hover:border-cinnabar/40">清除筛选</button>
        </div>
      ) : (
        <>
          <div className="ink-card hidden overflow-hidden rounded-lg md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line bg-paper-deep/65 text-[11px] font-bold tracking-wider text-ink-faint">
                    <th scope="col" className="px-4 py-3">装备</th>
                    <th scope="col" className="px-3 py-3">类型</th>
                    <th scope="col" className="px-3 py-3">专属特技</th>
                    <th scope="col" className="w-[30%] px-3 py-3">特技效果</th>
                    <th scope="col" className="px-3 py-3">普通特技</th>
                    <th scope="col" className="px-3 py-3">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id} className="border-b border-line/70 align-top last:border-b-0 hover:bg-cinnabar/[0.035]">
                      <td className="px-4 py-3">
                        <Link href={`/equipment/${item.id}`} className="group flex min-w-[140px] items-center gap-2.5">
                          <EquipmentImage item={item} className="size-12" />
                          <span>
                            <span className="block font-display text-[13px] font-bold group-hover:text-cinnabar-deep">{item.name}</span>
                            <span className="mt-0.5 block text-[10px] text-bronze">{item.quality}</span>
                          </span>
                        </Link>
                      </td>
                      <td className="px-3 py-3.5"><SlotBadge slot={item.slot} /></td>
                      <td className="px-3 py-3.5 text-[12px] font-bold text-cinnabar-deep">{item.exclusiveSkill || "—"}</td>
                      <td className="px-3 py-3.5">
                        <p className="[display:-webkit-box] overflow-hidden text-[12px] leading-5 text-ink-soft [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">{item.exclusiveSkillDesc || "官网暂无专属特技记录"}</p>
                      </td>
                      <td className="px-3 py-3.5"><SkillPills value={item.normalSkills} limit={4} /></td>
                      <td className="px-3 py-3.5">{actions(item)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-3 md:hidden">
            {filtered.map((item) => (
              <article key={item.id} className="ink-card rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Link href={`/equipment/${item.id}`} aria-label={`查看${item.name}详情`}><EquipmentImage item={item} className="size-16" /></Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/equipment/${item.id}`} className="font-display text-[15px] font-bold hover:text-cinnabar-deep">{item.name}</Link>
                    <div className="mt-1.5 flex items-center gap-2"><SlotBadge slot={item.slot} /><span className="text-[11px] text-bronze">{item.quality}</span></div>
                  </div>
                </div>
                <p className="mt-3 text-[12px] leading-5 text-ink-soft">
                  <span className="font-semibold text-cinnabar-deep">{item.exclusiveSkill || "专属特技"}：</span>
                  {item.exclusiveSkillDesc || "官网暂无记录"}
                </p>
                <div className="mt-2.5"><SkillPills value={item.normalSkills} limit={4} /></div>
                <div className="mt-3 border-t border-line pt-3">{actions(item)}</div>
              </article>
            ))}
          </div>
        </>
      )}

      {compared.length > 0 && (
        <div className="sticky bottom-3 z-20 mx-auto mt-5 flex max-w-sm items-center gap-3 rounded-full border border-line-strong bg-card/95 px-4 py-2.5 shadow-lg backdrop-blur">
          <span className="flex-1 text-xs text-ink-soft">已选 <strong className="font-display text-cinnabar-deep">{compared.length}</strong> / 3 件装备</span>
          <button type="button" onClick={() => document.getElementById("equipment-compare")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="rounded-full bg-cinnabar px-3 py-1.5 text-xs font-semibold text-paper hover:bg-cinnabar-deep">查看对比</button>
          <button type="button" onClick={() => setSelected([])} className="text-xs text-ink-faint hover:text-cinnabar-deep">清空</button>
        </div>
      )}
      <p className="mt-4 text-[11px] leading-relaxed text-ink-faint">数据和图像来自灵犀互娱官方资料站；空白字段表示官网未提供。具体效果请以游戏内实际版本为准。</p>
    </div>
  );
}
