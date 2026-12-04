// 同步灵犀互娱官方资料站装备库；只更新 equipment 表，不覆盖其他章节。
// 用法：npx tsx scripts/sync-equipment.ts
import "dotenv/config";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { db, pool } from "@/db";
import { equipment } from "@/db/schema";

const GATEWAY = "https://galaxias-api.lingxigames.com/ds/ajax/endpoint.json";
const SOURCE = "https://sgzzlb.lingxigames.com/station/";
const TABLE_ID = "350659411548294145";
const HEADERS = {
  "Content-Type": "application/json",
  Origin: "https://sgzzlb.lingxigames.com",
  Referer: SOURCE,
  "User-Agent": "Mozilla/5.0 (compatible; LocalBook/1.0)",
};
const PNG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

type ApiItem = {
  priRowId: string;
  priVal: string;
  details?: { key: string; val?: string | number | null }[];
};
type ApiResult = { totalCount?: number; items?: ApiItem[] };
type RawItem = { priRowId: string; name: string; details: Record<string, string> };
type EquipmentRow = typeof equipment.$inferInsert;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(api: string, params: Record<string, unknown>): Promise<ApiResult> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(GATEWAY, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify({ api, params: { gameId: 10000100, ...params } }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const body = (await response.json()) as { success?: boolean; state?: { code?: number }; result?: ApiResult };
      if (!body.success || !body.result) throw new Error(`接口错误 ${body.state?.code ?? "unknown"}`);
      return body.result;
    } catch (error) {
      lastError = error;
      if (attempt < 3) await sleep(500 * (attempt + 1));
    }
  }
  throw lastError;
}

async function getList(): Promise<ApiItem[]> {
  const all: ApiItem[] = [];
  let total: number | undefined;
  for (let page = 0; ; page++) {
    const result = await request("/api/l/owresource/getQueryDataInfoListByCategory", {
      tbId: TABLE_ID,
      categoryIds: "",
      page,
      size: 28,
    });
    if (typeof result.totalCount !== "number" || result.totalCount < 1 || !Array.isArray(result.items)) {
      throw new Error("官网装备列表为空或格式异常，已停止同步");
    }
    if (total !== undefined && result.totalCount !== total) throw new Error("同步期间官网装备总数变化，请重新执行");
    total = result.totalCount;
    all.push(...result.items);
    if (all.length >= total) break;
    if (result.items.length === 0) throw new Error("官网装备分页不完整，已停止同步");
  }
  const ids = new Set(all.map((item) => item.priRowId));
  if (all.length !== total || ids.size !== total || all.some((item) => !item.priRowId || !item.priVal)) {
    throw new Error("官网装备列表数量或 ID 异常，已停止同步");
  }
  return all;
}

async function mapLimit<T, R>(input: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const result: R[] = new Array(input.length);
  let current = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, input.length) }, async () => {
      while (current < input.length) {
        const index = current++;
        result[index] = await fn(input[index]);
      }
    }),
  );
  return result;
}

async function getDetail(item: ApiItem): Promise<RawItem> {
  const result = await request("/api/l/owresource/getQueryDataInfoByPriId", {
    tbId: TABLE_ID,
    priRowId: item.priRowId,
  });
  const row = result.items?.[0];
  if (!row || row.priRowId !== item.priRowId || !Array.isArray(row.details)) {
    throw new Error(`装备详情缺失：${item.priVal} (${item.priRowId})`);
  }
  const details: Record<string, string> = {};
  for (const field of row.details) details[field.key] = String(field.val ?? "").trim();
  if (!details["装备类型"] || !details["装备品质"]) throw new Error(`装备分类缺失：${item.priVal}`);
  return { priRowId: row.priRowId, name: row.priVal || item.priVal, details };
}

function normalize(row: RawItem): EquipmentRow {
  const d = row.details;
  return {
    id: row.priRowId,
    name: row.name,
    quality: d["装备品质"],
    slot: d["装备类型"],
    intro: d["装备介绍"] || "",
    exclusiveSkill: (d["专属特技"] || "").replace(/\/+$/, ""),
    exclusiveSkillDesc: d["专属特技介绍"] || "",
    normalSkills: (d["普通特技"] || "").replace(/\/+$/, ""),
    iconUrl: d.PCicon || d["PC图标"] || "",
  };
}

async function isPng(path: string): Promise<boolean> {
  try {
    const bytes = await readFile(path);
    return bytes.length > 500 && bytes.subarray(0, 8).equals(PNG);
  } catch {
    return false;
  }
}

async function downloadImage(path: string, urls: string[], unchanged: boolean): Promise<"existing" | "downloaded"> {
  if (unchanged && (await isPng(path))) return "existing";
  const candidates = [...new Set(urls.filter((url) => /^https?:\/\//.test(url)))];
  for (const url of candidates) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetch(url, {
          headers: { "User-Agent": HEADERS["User-Agent"], Referer: SOURCE },
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const bytes = Buffer.from(await response.arrayBuffer());
        if (bytes.length <= 500 || !bytes.subarray(0, 8).equals(PNG)) throw new Error("图片不是有效 PNG");
        await writeFile(path, bytes);
        return "downloaded";
      } catch {
        if (attempt === 0) await sleep(300);
      }
    }
  }
  throw new Error(`无法下载装备图片 ${path}`);
}

async function main() {
  await Promise.all([
    mkdir("raw/data", { recursive: true }),
    mkdir("public/data", { recursive: true }),
    mkdir("public/images/equipment", { recursive: true }),
    mkdir("public/images/equipment-detail", { recursive: true }),
  ]);
  const slugs = JSON.parse(await readFile("src/lib/image-slugs.json", "utf8")) as Record<string, Record<string, string>>;
  const imageName = (id: string) => slugs.equipment?.[id] ?? id;
  let previous = new Map<string, RawItem>();
  try {
    const data = JSON.parse(await readFile("raw/data/equipment.json", "utf8")) as { details: RawItem[] };
    previous = new Map(data.details.map((row) => [row.priRowId, row]));
  } catch {
    // 首次同步时无旧快照。
  }

  const list = await getList();
  console.log(`官网装备列表：${list.length} 条，正在获取详情……`);
  const details = await mapLimit(list, 5, getDetail);
  const rows = details.map(normalize);
  const results = await mapLimit(details, 6, async (row) => {
    const old = previous.get(row.priRowId)?.details;
    const d = row.details;
    const listImage = await downloadImage(
      `public/images/equipment/${imageName(row.priRowId)}.png`,
      [d.PCicon, d["移动icon"], d["PC图标"], d["移动图标"]].filter(Boolean),
      Boolean(old && old.PCicon === d.PCicon),
    );
    const detailImage = await downloadImage(
      `public/images/equipment-detail/${imageName(row.priRowId)}.png`,
      [d["PC图标"], d["移动图标"], d.PCicon, d["移动icon"]].filter(Boolean),
      Boolean(old && old["PC图标"] === d["PC图标"]),
    );
    return [listImage, detailImage];
  });
  const downloaded = results.flat().filter((result) => result === "downloaded").length;
  console.log(`图片校验完成：${results.length * 2} 张（新下载 ${downloaded} 张）`);

  await db.transaction(async (tx) => {
    for (const row of rows) {
      await tx.insert(equipment).values(row).onConflictDoUpdate({
        target: equipment.id,
        set: {
          name: row.name,
          quality: row.quality,
          slot: row.slot,
          intro: row.intro,
          exclusiveSkill: row.exclusiveSkill,
          exclusiveSkillDesc: row.exclusiveSkillDesc,
          normalSkills: row.normalSkills,
          iconUrl: row.iconUrl,
        },
      });
    }
  });

  const syncedAt = new Date().toISOString();
  await writeFile("raw/data/equipment.json", JSON.stringify({ syncedAt, list, details }, null, 1));
  const extra = JSON.parse(await readFile("raw/data/extra-equipment.json", "utf8")) as EquipmentRow[];
  const allRows = [...rows, ...extra];
  try {
    const clean = JSON.parse(await readFile("raw/data/clean.json", "utf8"));
    clean.equipment = allRows;
    await writeFile("raw/data/clean.json", JSON.stringify(clean, null, 1));
  } catch (error) {
    console.warn("未更新 clean.json：", error);
  }
  await writeFile(
    "public/data/equipment.json",
    JSON.stringify(
      {
        source: SOURCE,
        syncedAt,
        count: allRows.length,
        items: allRows.map((row) => ({
          ...row,
          localIcon: `/images/equipment/${imageName(row.id)}.png`,
          localDetailImage: `/images/equipment-detail/${imageName(row.id)}.png`,
        })),
      },
      null,
      2,
    ),
  );
  console.log(`同步成功：${rows.length} 件官方装备 + ${extra.length} 件补充装备，${syncedAt}`);
}

async function run() {
  try {
    await main();
  } catch (error) {
    console.error("同步失败：", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

void run();
