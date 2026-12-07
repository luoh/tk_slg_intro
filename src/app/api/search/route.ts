import { db } from "@/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get("q")?.trim();
  if (!q) return Response.json({ hits: [] });

  const [gs, ts, es, teams] = await Promise.all([
    db.query.generals.findMany(),
    db.query.tactics.findMany(),
    db.query.equipment.findMany(),
    db.query.teams.findMany(),
  ]);

  type Hit = { kind: "general" | "tactic" | "equipment" | "team"; id: string; name: string; sub: string };
  const hits: Hit[] = [];

  for (const g of gs) {
    const hitName =
      g.name.includes(q) ||
      g.tags.split(",").some((t) => t.includes(q)) ||
      g.innateTactic.includes(q) ||
      g.legacyTactic.includes(q);
    if (hitName) hits.push({ kind: "general", id: g.id, name: g.name, sub: `${g.faction} · ${g.cost} 统御` });
  }
  for (const t of ts) {
    if (t.name.includes(q) || t.sourceGeneral.includes(q)) {
      hits.push({ kind: "tactic", id: t.id, name: t.name, sub: `${t.type} · ${t.sourceGeneral || t.source}` });
    }
  }
  for (const e of es) {
    if (
      e.name.includes(q) ||
      e.exclusiveSkill.includes(q) ||
      e.exclusiveSkillDesc.includes(q) ||
      e.normalSkills.includes(q)
    ) {
      hits.push({ kind: "equipment", id: e.id, name: e.name, sub: `${e.slot} · ${e.quality}` });
    }
  }

  for (const team of teams) {
    if (team.name.includes(q) || team.members.some((m) => m.name.includes(q) || m.tactics.some((t) => t.name.includes(q)))) {
      hits.push({ kind: "team", id: team.id, name: team.name, sub: `${team.seasonCode} · ${team.tier} · ${team.score} 分` });
    }
  }

  return Response.json({ hits: hits.slice(0, 9) });
}
