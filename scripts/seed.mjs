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

const seasons = [
  { code: "S1", name: "群雄割据", era: "2019 年 9 月公测", kind: "常规赛季", description: "《三国志·战略版》公测首赛季。以三国乱世为背景，同州玩家共拓疆土，武将培养与同盟争霸的起点。", orderIndex: 1 },
  { code: "S2", name: "官渡之战", era: "首个循环赛季", kind: "常规赛季", description: "循环赛季第二幕。以袁绍、曹操官渡决战为舞台，引入新的地图区域与攻城节奏。", orderIndex: 2 },
  { code: "S3", name: "荆襄争乱", era: "循环赛季", kind: "常规赛季", description: "循环赛季第三幕。荆州、襄阳成为主战场，水路与陆路并进，开启循环赛季的标准模板。", orderIndex: 3 },
  { code: "S14", name: "兵战四时", era: "2022 年", kind: "常规赛季", description: "引入「同盟计策」系统，季节流转影响战局，同盟层面的策略博弈进一步强化。", orderIndex: 4 },
  { code: "PK1", name: "龙争虎斗", era: "PK 赛季", kind: "争锋赛季", description: "首个 PK（争锋）赛季。跨服对抗、全服玩家同场竞技，顶级战报与名将对决的舞台。", orderIndex: 5 },
  { code: "剧本·三顾之礼", name: "三顾之礼", era: "公元 207 年", kind: "剧本", description: "刘备携关羽、张飞三顾茅庐，诸葛亮隆中对策，三分天下之策由此而定。剧本开放对应事件战法。", orderIndex: 6 },
  { code: "剧本·虎牢关", name: "虎牢关", era: "公元 189 年", kind: "剧本", description: "关东诸侯会盟讨董，刘关张三英战吕布，虎牢关前一战成名。", orderIndex: 7 },
  { code: "剧本·群英会", name: "群英会", era: "公元 208 年", kind: "剧本", description: "曹操横槊赋诗、宴饮群英，刘备陪曹论英雄，周瑜赤壁前夜探曹营。", orderIndex: 8 },
  { code: "剧本·官渡", name: "官渡", era: "公元 200 年", kind: "剧本", description: "袁曹大战，以少胜多、火烧乌巢，奠定曹操统一北方之局。", orderIndex: 9 },
  { code: "剧本·赤壁", name: "赤壁", era: "公元 208 年", kind: "剧本", description: "孙刘联军火烧连营，赤壁鏖兵决定三分天下格局，是游戏最具代表性的火攻剧本。", orderIndex: 10 },
  { code: "剧本·五丈原", name: "五丈原", era: "公元 234 年", kind: "剧本", description: "诸葛亮最后一次北伐，与司马懿对峙五丈原，星落五丈原，鞠躬尽瘁的故事线。", orderIndex: 11 },
  { code: "剧本·襄樊", name: "襄樊", era: "公元 219 年", kind: "剧本", description: "关羽水淹七军、威震华夏，擒于禁、斩庞德，襄樊之战动摇曹魏荆州防线。", orderIndex: 12 },
  { code: "剧本·长坂坡", name: "长坂坡", era: "公元 208 年", kind: "剧本", description: "张飞据水断桥一声吼，赵子龙单骑救主，曹操弃靴于坡，乱军之中见忠勇。", orderIndex: 13 },
  { code: "剧本·定军山", name: "定军山", era: "公元 219 年", kind: "剧本", description: "黄忠阵斩夏侯渊，马岱斩韩浩，取定军山破曹军荆州援兵，汉中易主。", orderIndex: 14 },
  { code: "剧本·洛阳鏖战", name: "洛阳鏖战", era: "公元 211 年", kind: "剧本", description: "马超率关西联军进逼潼关、声震洛阳，河内之战动摇曹魏中枢军心。", orderIndex: 15 },
];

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

  for (const s of seasons) {
    await pool.query(
      `INSERT INTO seasons (code,name,era,kind,description,order_index) VALUES ($1,$2,$3,$4,$5,$6)`,
      [s.code, s.name, s.era, s.kind, s.description, s.orderIndex]
    );
  }
  console.log("seasons:", seasons.length);
  console.log("SEED OK");
} finally {
  await pool.end();
}
