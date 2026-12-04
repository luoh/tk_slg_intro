// 规范化官方数据 -> raw/data/clean.json，并批量下载立绘/图标到 public/images
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const wg = JSON.parse(readFileSync("raw/data/generals.json", "utf8"));
const zf = JSON.parse(readFileSync("raw/data/tactics.json", "utf8"));
const zb = JSON.parse(readFileSync("raw/data/equipment.json", "utf8"));

const slugs = JSON.parse(readFileSync("src/lib/image-slugs.json", "utf8"));
const imageName = (kind, id) => slugs[kind][id] || id;
const img = (d, ...keys) => keys.map((k) => d[k]).find((v) => v && /^https?:/.test(v));
const num = (v) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : null;
};

const generals = wg.details.map((g) => {
  const d = g.details || {};
  const bonds = [1, 2, 3].map((i) => ({
    name: d[`缘分${i}名称`] || "",
    desc: d[`缘分${i}介绍文案`] || "",
  })).filter((b) => b.name);
  return {
    id: g.priRowId,
    name: g.name,
    faction: d["阵营"] || "群",
    stars: num(d["星级"]) ?? 0,
    cost: num(d["cost"]) ?? 0,
    tags: d["武将标签"] || "",
    season: d["所属赛季"] || "",
    bio: d["列传"] || "",
    power: num(d["武力"]),
    intel: num(d["智力"]),
    lead: num(d["统率"]),
    speed: num(d["速度"]),
    politics: num(d["政治"]),
    charm: num(d["魅力"]),
    aptCavalry: d["兵种适性骑兵"] || "C",
    aptShield: d["兵种适性盾兵"] || "C",
    aptArchery: d["兵种适性弓兵"] || "C",
    aptSpear: d["兵种适性枪兵"] || "C",
    aptSiege: d["兵种适性器械"] || "C",
    innateTactic: d["自带战法"] || "",
    innateTacticDesc: d["自带战法描述"] || "",
    legacyTactic: d["传承战法"] || "",
    legacyTacticDesc: d["传承战法描述"] || "",
    bonds,
    portraitUrl: img(d, "PC立绘", "移动立绘") || "",
    iconUrl: img(d, "PCicon", "移动icon") || "",
  };
});

const tactics = zf.details.map((t) => {
  const d = t.details || {};
  const rawAnalysis = d["战法解析"] || "";
  return {
    id: t.priRowId,
    name: t.name,
    quality: d["战法品质"] || "B",
    type: d["战法类型"] || "主动",
    target: d["战法目标"] || "",
    effect: d["战法描述"] || "",
    analysis: /^\d+$/.test(rawAnalysis) ? "" : rawAnalysis,
    source: d["战法来源"] || "自带战法",
    sourceGeneral: d["来源武将"] || "",
    troopLimit: d["兵种限制"] || "",
    season: d["所属赛季"] || "",
    iconUrl: img(d, "PCicon", "pc图标") || "",
  };
});

const equipment = zb.details.map((e) => {
  const d = e.details || {};
  return {
    id: e.priRowId,
    name: e.name,
    quality: d["装备品质"] || "凡品",
    slot: d["装备类型"] || "宝物",
    intro: d["装备介绍"] || "",
    exclusiveSkill: (d["专属特技"] || "").replace(/\/$/, ""),
    exclusiveSkillDesc: d["专属特技介绍"] || "",
    normalSkills: (d["普通特技"] || "").replace(/\/$/, ""),
    iconUrl: img(d, "PCicon", "PC图标") || "",
  };
});

const extra = JSON.parse(readFileSync("raw/data/extra-equipment.json", "utf8"));
writeFileSync("raw/data/clean.json", JSON.stringify({ generals, tactics, equipment: [...equipment, ...extra] }, null, 1));
console.log("clean:", generals.length, "generals", tactics.length, "tactics", equipment.length + extra.length, "equipment");

// ---- 图片下载 ----
const jobs = [];
for (const g of generals) {
  if (g.portraitUrl) jobs.push([g.portraitUrl, `public/images/portraits/${imageName("generals", g.id)}.png`]);
  if (g.iconUrl) jobs.push([g.iconUrl, `public/images/icons/${imageName("generals", g.id)}.png`]);
}
for (const t of tactics) if (t.iconUrl) jobs.push([t.iconUrl, `public/images/tactics/${imageName("tactics", t.id)}.png`]);
for (const e of equipment) if (e.iconUrl) jobs.push([e.iconUrl, `public/images/equipment/${imageName("equipment", e.id)}.png`]);

mkdirSync("public/images/portraits", { recursive: true });
mkdirSync("public/images/icons", { recursive: true });
mkdirSync("public/images/tactics", { recursive: true });
mkdirSync("public/images/equipment", { recursive: true });

let done = 0, failed = 0, skipped = 0;
const t0 = Date.now();
await (async () => {
  let i = 0;
  const worker = async () => {
    while (i < jobs.length) {
      const idx = i++;
      const [url, dest] = jobs[idx];
      if (existsSync(dest) && readFileSync(dest).length > 500) { skipped++; continue; }
      try {
        const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
        if (!res.ok) throw new Error(res.status);
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 500) throw new Error("too small");
        writeFileSync(dest, buf);
      } catch (e) {
        failed++;
        console.error("img failed", dest, e.message);
      }
      done++;
      if (done % 60 === 0) console.log(`imgs ${done + skipped}/${jobs.length} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
})();
console.log(`images: downloaded=${done} skipped=${skipped} failed=${failed} total=${jobs.length} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
