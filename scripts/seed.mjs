// 将 raw/data/clean.json 写入 PostgreSQL
import "dotenv/config";
import { readFileSync } from "node:fs";
import pg from "pg";

const data = JSON.parse(readFileSync("raw/data/clean.json", "utf8"));
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

function multiInsert(prefix, rows) {
  const per = rows[0].length;
  const values = rows.map((r, i) => `(${Array.from({ length: per }, (_, j) => `$${i * per + j + 1}`).join(",")})`);
  return { sql: prefix + values.join(","), params: rows.flat() };
}

const seasons = JSON.parse(readFileSync("raw/data/seasons.json", "utf8"));

try {
  await pool.query("TRUNCATE generals, tactics, equipment, teams, seasons RESTART IDENTITY CASCADE");
  console.log("truncated");

  const g = data.generals.map((g, i) => ({ ...g, sortOrder: i }));
  for (let i = 0; i < g.length; i += 50) {
    const rows = g.slice(i, i + 50).map((r) => [
      r.id, r.name, r.faction, r.stars, r.cost, r.tags, r.season, r.bio,
      r.power, r.intel, r.lead, r.speed, r.politics, r.charm,
      r.aptCavalry, r.aptShield, r.aptArchery, r.aptSpear, r.aptSiege,
      r.innateTactic, r.innateTacticDesc, r.legacyTactic, r.legacyTacticDesc,
      JSON.stringify(r.bonds || []), r.portraitUrl, r.iconUrl, r.sortOrder,
    ]);
    const { sql, params } = multiInsert(
      `INSERT INTO generals (id,name,faction,stars,cost,tags,season,bio,power,intel,lead,speed,politics,charm,
        apt_cavalry,apt_shield,apt_archery,apt_spear,apt_siege,innate_tactic,innate_tactic_desc,legacy_tactic,
        legacy_tactic_desc,bonds,portrait_url,icon_url,sort_order) VALUES `,
      rows
    );
    await pool.query(sql, params);
  }
  console.log("generals:", g.length);

  const t = data.tactics;
  for (let i = 0; i < t.length; i += 50) {
    const rows = t.slice(i, i + 50).map((r) => [r.id, r.name, r.quality, r.type, r.target, r.effect, r.analysis, r.source, r.sourceGeneral, r.troopLimit, r.season, r.iconUrl]);
    const { sql, params } = multiInsert(
      `INSERT INTO tactics (id,name,quality,type,target,effect,analysis,source,source_general,troop_limit,season,icon_url) VALUES `,
      rows
    );
    await pool.query(sql, params);
  }
  console.log("tactics:", t.length);

  const e = data.equipment;
  for (let i = 0; i < e.length; i += 25) {
    const rows = e.slice(i, i + 25).map((r) => [r.id, r.name, r.quality, r.slot, r.intro, r.exclusiveSkill, r.exclusiveSkillDesc, r.normalSkills, r.iconUrl]);
    const { sql, params } = multiInsert(
      `INSERT INTO equipment (id,name,quality,slot,intro,exclusive_skill,exclusive_skill_desc,normal_skills,icon_url) VALUES `,
      rows
    );
    await pool.query(sql, params);
  }
  console.log("equipment:", e.length);

  const teamData = JSON.parse(readFileSync("raw/data/teams.json", "utf8"));
  const teams = teamData.teams;
  for (let i = 0; i < teams.length; i += 50) {
    const rows = teams.slice(i, i + 50).map((r) => [
      r.id, r.name, r.tier, r.score, r.seasonCode, r.seasonName, r.faction, r.troop,
      r.summary, JSON.stringify(r.members || []), r.sourceUrl, r.sortOrder,
    ]);
    const { sql, params } = multiInsert(
      `INSERT INTO teams (id,name,tier,score,season_code,season_name,faction,troop,summary,members,source_url,sort_order) VALUES `,
      rows
    );
    await pool.query(sql, params);
  }
  console.log("teams:", teams.length);

  const seasonRows = seasons.map((s) => [
    s.code, s.name, s.era, s.kind, s.newEvents, s.previewUrl, s.introUrl, s.status, s.description, s.orderIndex,
  ]);
  const seasonInsert = multiInsert(
    `INSERT INTO seasons (code,name,era,kind,new_events,preview_url,intro_url,status,description,order_index) VALUES `,
    seasonRows
  );
  await pool.query(seasonInsert.sql, seasonInsert.params);
  console.log("seasons:", seasons.length);
  console.log("SEED OK");
} finally {
  await pool.end();
}
