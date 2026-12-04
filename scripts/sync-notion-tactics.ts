// 参考太空小孩 Notion 知识库补齐战法：只新增官网未收录的战法，不覆盖已有官网数据。
// 数据来源: https://spacekid.notion.site/sgz-zf (三国志战略版战法列表)
// 用法：npx tsx scripts/sync-notion-tactics.ts
import "dotenv/config";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { db, pool } from "@/db";
import { tactics } from "@/db/schema";

const NOTION_API = "https://www.notion.so/api/v3";
const SOURCE = "https://spacekid.notion.site/sgz-zf?v=3227de1ce38942d8bde934260519cade";
const COLLECTION = "d4c2ac16-4726-40d0-bac0-31921126d967";
const VIEW = "3227de1c-e389-42d8-bde9-34260519cade";
const PNG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

type RichText = (string | [string, ...unknown[]])[];
type BlockRecord = {
  value?: { value?: { id: string; properties?: Record<string, RichText>; format?: { page_icon?: string } } };
};
type TacticRow = typeof tactics.$inferInsert;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function notionPost(path: string, body: unknown): Promise<unknown> {
  const response = await fetch(`${NOTION_API}/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "User-Agent": "Mozilla/5.0" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`Notion ${path} HTTP ${response.status}`);
  return response.json();
}

function textOf(prop?: RichText): string {
  if (!prop) return "";
  return prop.map((seg) => (Array.isArray(seg) ? String(seg[0] ?? "") : String(seg))).join("");
}

function refsOf(prop?: RichText): string[] {
  const out: string[] = [];
  if (!prop) return out;
  for (const seg of prop) {
    if (Array.isArray(seg) && Array.isArray(seg[1])) {
      for (const sub of seg[1] as unknown[]) {
        if (Array.isArray(sub) && sub[0] === "p" && typeof sub[1] === "string") out.push(sub[1]);
      }
    }
  }
  return out;
}

/** 去掉 Notion 效果文本中的更新历史，只保留当前版本。 */
function cleanEffect(raw: string): string {
  let t = raw.trim();
  if (!t || t === "待补充") return "";
  const originalIdx = t.indexOf("原始版本");
  if (originalIdx > 0) t = t.slice(0, originalIdx).trim();
  t = t.replace(/^\d{4}-\d{2}-\d{2}\s*更新[^\n]*\n/, "").trim();
  const marker = t.match(/\n\d{4}-\d{2}-\d{2}\s*更新/);
  if (marker?.index !== undefined) t = t.slice(0, marker.index).trim();
  return t === "待补充" ? "" : t;
}

const TROOP_MAP: Record<string, string> = { 骑: "骑兵", 盾: "盾兵", 弓: "弓兵", 枪: "枪兵", 器: "器械" };
function mapTroops(value: string): string {
  return value
    .split(/[,，、]/)
    .map((part) => TROOP_MAP[part.trim()] || part.trim())
    .filter(Boolean)
    .join("、");
}

const SEASON_LIKE = /赛季|之战|争洛阳|\(S\d|PK 通用|汉焰长明|兖州之战|潼关之战|乱世烽烟|英雄露颖|英雄集结|军争地利|兴师伐乱|王师秉节|北定中原|赤壁之战|天下争锋|官渡之战|群雄割据|襄樊之战/;
function isGeneralName(name: string): boolean {
  return Boolean(name) && !SEASON_LIKE.test(name);
}

async function resolveTitles(ids: string[]): Promise<Map<string, string>> {
  const titles = new Map<string, string>();
  for (let i = 0; i < ids.length; i += 50) {
    const chunk = ids.slice(i, i + 50);
    try {
      const data = (await notionPost("getRecordValues", {
        requests: chunk.map((id) => ({ table: "block", id })),
      })) as { results?: { value?: { properties?: { title?: RichText } } }[] };
      (data.results || []).forEach((rec, index) => {
        const name = textOf(rec?.value?.properties?.title);
        if (name) titles.set(chunk[index], name);
      });
    } catch {
      // 部分页面位于其他 cell，逐个重试
      for (const id of chunk) {
        try {
          const data = (await notionPost("getRecordValues", {
            requests: [{ table: "block", id }],
          })) as { results?: { value?: { properties?: { title?: RichText } } }[] };
          const name = textOf(data.results?.[0]?.value?.properties?.title);
          if (name) titles.set(id, name);
        } catch {
          /* 无法解析则跳过 */
        }
        await sleep(30);
      }
    }
  }
  return titles;
}

async function downloadIcon(path: string, url: string): Promise<boolean> {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0", Referer: SOURCE },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return false;
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length <= 500 || !bytes.subarray(0, 8).equals(PNG)) return false;
    await writeFile(path, bytes);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  await mkdir("raw/data", { recursive: true });
  await mkdir("public/data", { recursive: true });
  await mkdir("public/images/tactics", { recursive: true });

  const data = (await notionPost("queryCollection", {
    collection: { id: COLLECTION },
    collectionView: { id: VIEW },
    loader: {
      type: "reducer",
      reducers: { collection_query: { type: "results", limit: 500, loadContentCover: false } },
      filter: { filters: [], operator: "and" },
      sort: [],
      searchQuery: "",
      userTimeZone: "Asia/Shanghai",
    },
  })) as {
    result?: { reducerResults?: { collection_query?: { blockIds?: string[]; hasMore?: boolean } } };
    recordMap?: { block?: Record<string, BlockRecord> };
  };
  const blockIds = data.result?.reducerResults?.collection_query?.blockIds || [];
  const blocks = data.recordMap?.block || {};
  if (blockIds.length === 0) throw new Error("Notion 战法库为空，已停止同步");
  console.log(`Notion 战法：${blockIds.length} 条`);

  const existing = await db.query.tactics.findMany({ columns: { name: true } });
  const existingNames = new Set(existing.map((row) => row.name));

  type Parsed = {
    id: string;
    name: string;
    quality: string;
    type: string;
    target: string;
    effect: string;
    source: string;
    troopLimit: string;
    season: string;
    icon: string;
    refs: string[];
  };
  const parsed: Parsed[] = [];
  const allRefs = new Set<string>();
  for (const blockId of blockIds) {
    const value = blocks[blockId]?.value?.value;
    const props = value?.properties || {};
    const name = textOf(props.title);
    const type = textOf(props["@LAx"]);
    if (!name || !type) continue; // 跳过空占位行
    if (existingNames.has(name)) continue; // 官网已有，不覆盖
    const refs = [...refsOf(props["@|@u"]), ...refsOf(props.BrdA), ...refsOf(props["H\\\\WX"])];
    refs.forEach((ref) => allRefs.add(ref));
    const qualityNum = textOf(props["@SwI"]);
    parsed.push({
      id: blockId.replace(/-/g, ""),
      name,
      quality: textOf(props["{zLr"]) || ({ "1": "S", "2": "A", "3": "B" }[qualityNum] ?? "S"),
      type,
      target: textOf(props.hRMB),
      effect: cleanEffect(textOf(props["a^Kk"])),
      source: textOf(props.WBYj) || "事件战法",
      troopLimit: mapTroops(textOf(props["[gY:"])),
      season: textOf(props[":Kn="]),
      icon: value?.format?.page_icon || "",
      refs,
    });
  }
  console.log(`待新增：${parsed.length} 条`);

  const titles = await resolveTitles([...allRefs]);
  console.log(`来源武将解析：${titles.size} / ${allRefs.size}`);

  const rows: TacticRow[] = parsed.map((row) => ({
    id: row.id,
    name: row.name,
    quality: row.quality,
    type: row.type,
    target: row.target,
    effect: row.effect,
    analysis: "",
    source: row.source,
    sourceGeneral: [
      ...new Set(
        row.refs
          .map((ref) => titles.get(ref))
          .filter((name): name is string => typeof name === "string" && isGeneralName(name)),
      ),
    ].join("、"),
    troopLimit: row.troopLimit,
    season: row.season,
    iconUrl: row.icon
      ? `https://www.notion.so/image/${encodeURIComponent(row.icon)}?table=block&id=${row.id}&cache=v2`
      : "",
  }));

  let downloaded = 0;
  for (const row of rows) {
    if (!row.iconUrl) continue;
    if (await downloadIcon(`public/images/tactics/${row.id}.png`, row.iconUrl)) downloaded++;
  }
  console.log(`图标下载：${downloaded} / ${rows.filter((row) => row.iconUrl).length}`);

  for (const row of rows) {
    await db.insert(tactics).values(row).onConflictDoNothing();
  }

  // 更新 clean.json，保证 seed 重跑不丢失
  try {
    const clean = JSON.parse(await readFile("raw/data/clean.json", "utf8")) as {
      tactics: Record<string, unknown>[];
    };
    const known = new Set(clean.tactics.map((row) => row.name as string));
    for (const row of rows) {
      if (!known.has(row.name)) clean.tactics.push({ ...row });
    }
    await writeFile("raw/data/clean.json", JSON.stringify(clean, null, 1));
  } catch (error) {
    console.warn("未更新 clean.json：", error);
  }

  const syncedAt = new Date().toISOString();
  await writeFile(
    "public/data/tactics-notion.json",
    JSON.stringify({ source: SOURCE, syncedAt, count: rows.length, items: rows }, null, 2),
  );
  console.log(`同步成功：新增 ${rows.length} 条战法，${syncedAt}`);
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
