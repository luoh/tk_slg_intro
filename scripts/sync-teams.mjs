import "dotenv/config";
import { mkdir, writeFile } from "node:fs/promises";
import pg from "pg";

const BASE = "https://sanzhan.slgsim.com";
const LIST = `${BASE}/zh-hans/teams/`;
const HEADERS = { "User-Agent": "Mozilla/5.0 (compatible; LocalBook/1.0)" };
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function get(url) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(20000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 2) await sleep(400 * (attempt + 1));
    }
  }
  throw lastError;
}

const strip = (value) => value.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();

function parseList(html) {
  const cards = [...html.matchAll(/<article class="cn-team-card"[\s\S]*?<\/article>/g)].map((match, index) => {
    const card = match[0];
    const attr = (name) => (card.match(new RegExp(`data-${name}="([^"]*)"`)) || [])[1] || "";
    const href = (card.match(/class="cn-team-card-title" href="([^"]+)"/) || [])[1] || "";
    const name = strip((card.match(/class="cn-team-card-title" href="[^"]+">([^<]+)<\/a>/) || [])[1] || "");
    const score = Number((card.match(/<b>(\d+) 分<\/b>/) || [])[1] || 0);
    const meta = strip((card.match(/class="cn-team-card-meta">([\s\S]*?)<\/p>/) || [])[1] || "").split(/\s+/);
    const members = [...card.matchAll(/aria-label="(?:主将|副将 \d)：([^"]+)"/g)].map((m) => m[1]);
    return {
      id: href.split("/").filter(Boolean).at(-1) || "",
      name,
      tier: attr("tier"),
      score,
      seasonCode: attr("season"),
      seasonName: meta[2] || "",
      faction: attr("faction"),
      troop: attr("troops"),
      members,
      sourceUrl: `${BASE}${href}`,
      sortOrder: index,
    };
  });
  if (cards.length === 0 || cards.some((card) => !card.id || !card.name)) throw new Error("推荐队伍列表解析失败");
  return cards;
}

function parseDetail(html) {
  const tier = (html.match(/class="cn-team-tier">([^<]+)</) || [])[1] || "";
  const score = Number((html.match(/<b>(\d+) 分<\/b>/) || [])[1] || 0);
  const name = strip((html.match(/<h1>([^<]+)<\/h1>/) || [])[1] || "");
  const summary = strip((html.match(/<\/h1><p>([^<]*)<\/p>/) || [])[1] || "");
  const facts = [...html.matchAll(/<div><span>([^<]+)<\/span><strong>([^<]+)<\/strong><\/div>/g)]
    .reduce((acc, m) => ({ ...acc, [m[1]]: m[2] }), {});
  const members = [...html.matchAll(/<section class="cn-team-member-card">([\s\S]*?)<\/section>/g)].map((match, index) => {
    const card = match[1];
    const role = strip((card.match(/class="cn-team-member-role">([^<]+)</) || [])[1] || "");
    const general = strip((card.match(/<h2><a[^>]*>([^<]+)<\/a><\/h2>/) || [])[1] || "");
    const rows = [...card.matchAll(/<div class="cn-team-member-row"><dt>([^<]+)<\/dt><dd>([\s\S]*?)<\/dd><\/div>/g)]
      .map((row) => {
        const label = strip(row[1]);
        const level = (row[2].match(/<small>([^<]+)<\/small>/) || [])[1] || "";
        return { label, value: strip(row[2]), level };
      });
    const tactics = rows.filter((row) => row.label.startsWith("战法")).map((row) => ({
      name: row.level ? row.value.slice(0, -row.level.length) : row.value,
      level: row.level,
    }));
    const alternative = rows.find((row) => row.label === "替代")?.value || "";
    const attribute = rows.find((row) => row.label === "加点")?.value || "";
    return { role: role || `副将 ${index}`, name: general, tactics, alternative, attribute };
  });
  if (!name || members.length === 0) throw new Error("推荐队伍详情解析失败");
  return { name, tier, score, summary, seasonText: facts["赛季"] || "", faction: facts["国别"] || "", troop: facts["兵种"] || "", members };
}

async function mapLimit(input, limit, fn) {
  const result = new Array(input.length);
  let current = 0;
  await Promise.all(Array.from({ length: Math.min(limit, input.length) }, async () => {
    while (current < input.length) {
      const index = current++;
      result[index] = await fn(input[index]);
    }
  }));
  return result;
}

const limit = Number(process.env.TEAM_LIMIT || 0);
await mkdir("raw/data", { recursive: true });
const list = parseList(await get(LIST));
const targets = limit > 0 ? list.slice(0, limit) : list;
console.log(`列表 ${list.length} 支，正在获取 ${targets.length} 支详情……`);
let current = 0;
const teams = await mapLimit(targets, 8, async (item) => {
  const detail = parseDetail(await get(item.sourceUrl));
  current++;
  if (current % 100 === 0) console.log(`详情 ${current}/${targets.length}`);
  return {
    ...item,
    name: detail.name || item.name,
    tier: detail.tier || item.tier,
    score: detail.score || item.score,
    seasonName: (detail.seasonText.split(" · ")[1] || item.seasonName).replace(/（\d+）$/, ""),
    faction: detail.faction || item.faction,
    troop: detail.troop || item.troop,
    summary: detail.summary,
    members: detail.members,
  };
});
await writeFile("raw/data/teams.json", JSON.stringify({ syncedAt: new Date().toISOString(), source: LIST, teams }, null, 1) + "\n");

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
try {
  for (const team of teams) {
    await pool.query(
      `INSERT INTO teams (id,name,tier,score,season_code,season_name,faction,troop,summary,members,source_url,sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name, tier=EXCLUDED.tier, score=EXCLUDED.score,
         season_code=EXCLUDED.season_code, season_name=EXCLUDED.season_name, faction=EXCLUDED.faction,
         troop=EXCLUDED.troop, summary=EXCLUDED.summary, members=EXCLUDED.members,
         source_url=EXCLUDED.source_url, sort_order=EXCLUDED.sort_order`,
      [team.id, team.name, team.tier, team.score, team.seasonCode, team.seasonName, team.faction, team.troop,
        team.summary, JSON.stringify(team.members), team.sourceUrl, team.sortOrder],
    );
  }
} finally {
  await pool.end();
}
console.log(`完成：${teams.length} 支队伍 -> raw/data/teams.json 与数据库`);
