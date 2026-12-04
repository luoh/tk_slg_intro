// 从官方数据站网关抓取 三国志·战略版 武将 / 战法 / 装备 全量数据
// 数据来源: https://sgzzlb.lingxigames.com/station/ (灵犀互娱官方)
import { writeFileSync, mkdirSync } from "node:fs";

const GATEWAY = "https://galaxias-api.lingxigames.com/ds/ajax/endpoint.json";
const HEADERS = {
  "Content-Type": "application/json",
  Origin: "https://sgzzlb.lingxigames.com",
  Referer: "https://sgzzlb.lingxigames.com/",
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
};

const TB = {
  general: { tbId: "350659087930767364", cats: "" },
  tactic: { tbId: "350659307657771017", cats: "" },
  equipment: { tbId: "350659411548294145", cats: "" },
};

async function call(api, params, retries = 4) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(GATEWAY, {
      method: "POST",
      headers: HEADERS,
      body: JSON.stringify({ api, params: { gameId: 10000100, ...params } }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${api}`);
    const data = await res.json();
    if (data.success) return data.result || {};
    if (attempt >= retries) throw new Error(`API error ${data.state?.code}: ${api}`);
    await sleep(500 * (attempt + 1) + Math.random() * 300);
  }
}

async function listAll(tbId, categoryIds) {
  const out = [];
  let page = 0;
  const size = 28;
  for (;;) {
    const r = await call("/api/l/owresource/getQueryDataInfoListByCategory", {
      tbId, categoryIds, page, size,
    });
    const items = r.items || [];
    out.push(...items);
    const total = r.totalCount || 0;
    if (out.length >= total || items.length === 0) break;
    page += 1;
    await sleep(200);
  }
  return out;
}

async function detail(tbId, priRowId) {
  const r = await call("/api/l/owresource/getQueryDataInfoByPriId", { tbId, priRowId });
  const items = r.items || [];
  if (items.length === 0) return null;
  const item = items[0];
  const details = {};
  for (const d of item.details || []) details[d.key] = (d.val ?? "").toString().trim();
  return { priRowId: item.priRowId, name: item.priVal, details };
}

async function mapPool(items, limit, fn, onEach) {
  const results = new Array(items.length);
  let idx = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (idx < items.length) {
      const i = idx++;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          results[i] = await fn(items[i], i);
          onEach?.(i);
          break;
        } catch (e) {
          if (attempt === 2) {
            console.error("FAILED", items[i].priRowId, e.message);
            results[i] = { priRowId: items[i].priRowId, name: items[i].priVal, details: {}, _failed: true };
          } else {
            await sleep(400 * (attempt + 1));
          }
        }
      }
    }
  });
  await Promise.all(workers);
  return results;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

mkdirSync("raw/data", { recursive: true });

const generalsList = await listAll(TB.general.tbId, TB.general.cats);
const tacticsList = await listAll(TB.tactic.tbId, TB.tactic.cats);
const equipmentList = await listAll(TB.equipment.tbId, TB.equipment.cats);
console.log("lists:", generalsList.length, tacticsList.length, equipmentList.length);

const [generals, tactics, equipment] = await Promise.all([
  mapPool(generalsList, 5, (it) => detail(TB.general.tbId, it.priRowId), (i) => { if (i % 20 === 0) console.log("generals", i); }),
  mapPool(tacticsList, 5, (it) => detail(TB.tactic.tbId, it.priRowId), (i) => { if (i % 30 === 0) console.log("tactics", i); }),
  mapPool(equipmentList, 5, (it) => detail(TB.equipment.tbId, it.priRowId), (i) => { if (i % 20 === 0) console.log("equipment", i); }),
]);

writeFileSync("raw/data/generals.json", JSON.stringify({ list: generalsList, details: generals }, null, 1));
writeFileSync("raw/data/tactics.json", JSON.stringify({ list: tacticsList, details: tactics }, null, 1));
writeFileSync("raw/data/equipment.json", JSON.stringify({ list: equipmentList, details: equipment }, null, 1));
console.log("saved. failed:", generals.filter(g => g._failed).length + tactics.filter(t => t._failed).length + equipment.filter(e => e._failed).length);
