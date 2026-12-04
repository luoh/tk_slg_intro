import { readFile } from "node:fs/promises";
import path from "node:path";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { equipment } from "@/db/schema";
import { EquipmentTable } from "@/components/EquipmentTable";
import { IconDownload, IconArmor } from "@/components/icons";

export const dynamic = "force-dynamic";
export const metadata = { title: "装备库 · 三国志·战略版 知识库" };

const SLOT_ORDER = ["武器", "防具", "坐骑", "宝物"];

async function getSnapshotDate(): Promise<string | null> {
  try {
    const raw = await readFile(path.join(process.cwd(), "public/data/equipment.json"), "utf8");
    const snapshot = JSON.parse(raw) as { syncedAt?: string };
    if (!snapshot.syncedAt || Number.isNaN(new Date(snapshot.syncedAt).getTime())) return null;
    return new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Shanghai" }).format(new Date(snapshot.syncedAt));
  } catch {
    return null;
  }
}

export default async function EquipmentPage() {
  const [rows, snapshotDate] = await Promise.all([
    db.query.equipment.findMany({ orderBy: asc(equipment.id) }),
    getSnapshotDate(),
  ]);
  const order = (slot: string) => {
    const index = SLOT_ORDER.indexOf(slot);
    return index === -1 ? SLOT_ORDER.length : index;
  };
  const sorted = [...rows].sort((a, b) => order(a.slot) - order(b.slot) || a.id.localeCompare(b.id));

  return (
    <div className="fade-up">
      <header className="ink-card book-spine relative mb-6 overflow-hidden rounded-lg px-6 py-6 sm:px-8 sm:py-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-3 -top-9 font-serif text-[150px] font-black leading-none text-bronze/[0.07] sm:right-8">器</div>
        <div className="relative flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-[650px]">
            <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-cinnabar">
              卷三 · VOL.03 <span className="h-px w-6 bg-cinnabar/40" /> EQUIPMENT ARCHIVE
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-[36px]">装备图鉴<span className="ml-2 text-cinnabar">.</span></h1>
            <p className="mt-2 text-[13px] leading-6 text-ink-soft">
              源自《三国志·战略版》官方资料站，收录 <strong className="font-display text-cinnabar-deep">{rows.length}</strong> 件装备。
              查阅装备介绍、专属特技及普通特技，或选择装备进行对比。
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-faint">
              <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-leaf" /> 数据与图标已保存至本地</span>
              {snapshotDate && <><span className="text-line-strong">/</span><span>官网同步于 {snapshotDate}</span></>}
            </div>
          </div>
          <span aria-hidden="true" className="hidden size-12 place-items-center rounded-md border border-bronze/30 bg-bronze/10 text-bronze sm:grid">
            <IconArmor width={22} height={22} />
          </span>
        </div>
        <div className="relative mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
          <a
            href="/data/equipment.json"
            download="三国志战略版-装备数据.json"
            className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-paper/70 px-3 py-1.5 text-[11px] font-semibold text-ink-soft transition-colors hover:border-cinnabar/40 hover:text-cinnabar-deep"
          >
            <IconDownload width={13} height={13} /> 下载数据快照
          </a>
          <a href="https://sgzzlb.lingxigames.com/station/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-semibold text-ink-faint hover:text-cinnabar-deep">
            官方资料站 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <EquipmentTable equipment={sorted} />
    </div>
  );
}
