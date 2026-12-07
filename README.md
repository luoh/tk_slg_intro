# 三国志·战略版知识库

基于 Next.js、PostgreSQL 和 Drizzle ORM 的本地知识库，包含武将、战法、装备及赛季章节。

## 装备库

装备数据来自[灵犀互娱官方资料站](https://sgzzlb.lingxigames.com/station/)的装备库，并补充了[三略库](https://sanzhan.slgsim.com/zh-hans/equipment/)收录、官方接口未返回的 22 件装备（雕金剑、袁氏家谱、斩蛇剑等）。当前共 79 件，均为珍品：武器 26 件、防具 18 件、坐骑 13 件、宝物 22 件。官方未提供的字段显示为暂无记录；补充装备的特技效果参考三略库，图标来自本地素材库，收录范围不代表游戏中的全部装备或实时平衡性调整。

装备列表支持按类型、品质、名称、武将和特技筛选，并可以选择最多三件装备并排对比。每件装备有独立详情页；图标、详情图片及 JSON 快照都保存在本地，可在本地运行的书库中离线查阅。

## 推荐队伍

队伍数据来自[三略库](https://sanzhan.slgsim.com/zh-hans/teams/)，共收录 1,336 支推荐阵容，覆盖 26 个赛季。每支队伍记录强度、评分、赛季、国别、兵种、三名武将的战法与等级、替代战法和加点，并保留原始页面链接。目录支持按赛季、强度、国别、兵种筛选，也可搜索武将和战法。

更新队伍数据：

```bash
npx tsx scripts/sync-teams.mjs
```

脚本会重新抓取列表与详情，写入 `raw/data/teams.json` 并更新 `teams` 表；也可先生成快照后用 `node scripts/seed.mjs` 完整重建本地数据库。

## 赛季及剧本

赛季与剧本数据来自[太空小孩的赛季及剧本列表](https://spacekid.notion.site/sgz-sj?v=77a5a6cfd92e482bb5f60f0782968563)，共 29 条（S1–S29），记录上线季、类型、新事件、武将战法预告、剧本介绍及在线状态，保存于 `raw/data/seasons.json`，由 `node scripts/seed.mjs` 写入 `seasons` 表。

各赛季的新增武将、新传承战法、新事件及新事件战法离线保存于 `raw/data/season-changes.json`（共 74 位武将、36 条传承战法、29 条事件战法），页面直接读取该快照展示，无需联网。

## 更新装备数据

配置好 `.env` 中的 `DATABASE_URL` 并启动 PostgreSQL 后，在项目根目录运行：

```bash
npx tsx scripts/sync-equipment.ts
```

脚本会读取官网全部装备分页及详情，校验并下载图片，通过 Drizzle 更新装备表，并生成：

- `raw/data/equipment.json`：官方响应字段的本地快照；
- `public/data/equipment.json`：可从装备库页面下载的数据快照；
- `public/images/equipment/`：装备列表图标；
- `public/images/equipment-detail/`：装备详情图片。

同步仅更新装备表，不会清空武将、战法或其他章节。网络或官网数据不完整时会报错并停止，不会以不完整数据覆盖装备表。离线浏览仍需要在本地运行应用和 PostgreSQL；同步官网数据时需要联网。
