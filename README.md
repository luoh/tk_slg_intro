# 三国志·战略版知识库

基于 Next.js、PostgreSQL 和 Drizzle ORM 的本地知识库，包含武将、战法、装备及赛季章节。

## 装备库

装备数据来自[灵犀互娱官方资料站](https://sgzzlb.lingxigames.com/station/)的装备库，并补充了[三略库](https://sanzhan.slgsim.com/zh-hans/equipment/)收录、官方接口未返回的 22 件装备（雕金剑、袁氏家谱、斩蛇剑等）。当前共 79 件，均为珍品：武器 26 件、防具 18 件、坐骑 13 件、宝物 22 件。官方未提供的字段显示为暂无记录；补充装备的特技效果参考三略库，图标来自本地素材库，收录范围不代表游戏中的全部装备或实时平衡性调整。

装备列表支持按类型、品质、名称、武将和特技筛选，并可以选择最多三件装备并排对比。每件装备有独立详情页；图标、详情图片及 JSON 快照都保存在本地，可在本地运行的书库中离线查阅。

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
