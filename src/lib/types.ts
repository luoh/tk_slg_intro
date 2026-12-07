import imageSlugs from "./image-slugs.json";

const slugs = imageSlugs as Record<"generals" | "tactics" | "equipment", Record<string, string>>;
export const imageName = (kind: keyof typeof slugs, id: string) => slugs[kind][id] ?? id;

export type General = {
  id: string;
  name: string;
  faction: string;
  stars: number;
  cost: number;
  tags: string;
  season: string;
  bio: string;
  power: number;
  intel: number;
  lead: number;
  speed: number;
  politics: number;
  charm: number;
  aptCavalry: string;
  aptShield: string;
  aptArchery: string;
  aptSpear: string;
  aptSiege: string;
  innateTactic: string;
  innateTacticDesc: string;
  legacyTactic: string;
  legacyTacticDesc: string;
  bonds: { name: string; desc: string }[];
  portraitUrl: string;
  iconUrl: string;
  sortOrder: number;
};

export type Tactic = {
  id: string;
  name: string;
  quality: string;
  type: string;
  target: string;
  effect: string;
  analysis: string;
  source: string;
  sourceGeneral: string;
  troopLimit: string;
  season: string;
  iconUrl: string;
};

export type Equipment = {
  id: string;
  name: string;
  quality: string;
  slot: string;
  intro: string;
  exclusiveSkill: string;
  exclusiveSkillDesc: string;
  normalSkills: string;
  iconUrl: string;
};

export type TeamTactic = { name: string; level: string };
export type TeamMember = {
  role: string;
  name: string;
  tactics: TeamTactic[];
  alternative: string;
  attribute: string;
};

export type Team = {
  id: string;
  name: string;
  tier: string;
  score: number;
  seasonCode: string;
  seasonName: string;
  faction: string;
  troop: string;
  summary: string;
  members: TeamMember[];
  sourceUrl: string;
  sortOrder: number;
};

export type SeasonRow = {
  id: number;
  code: string;
  name: string;
  era: string;
  kind: string;
  newEvents: string;
  previewUrl: string;
  introUrl: string;
  status: string;
  description: string;
  orderIndex: number;
};

export const localPortrait = (id: string) => `/images/portraits/${imageName("generals", id)}.png`;
export const localIcon = (id: string) => `/images/icons/${imageName("generals", id)}.png`;
export const localTacticIcon = (id: string) => `/images/tactics/${imageName("tactics", id)}.png`;
export const localEquipmentIcon = (id: string) => `/images/equipment/${imageName("equipment", id)}.png`;

export function formatSeason(s: string) {
  if (!s) return "";
  if (/^\d+$/.test(s)) return `S${s}`;
  return s;
}

export const FACTION_COLOR: Record<string, string> = {
  魏: "text-lake bg-lake/10 border-lake/25",
  蜀: "text-leaf bg-leaf/10 border-leaf/25",
  吴: "text-cinnabar bg-cinnabar/10 border-cinnabar/25",
  群: "text-clay bg-clay/10 border-clay/25",
};

export const APT_COLOR: Record<string, string> = {
  S: "text-bronze bg-bronze/12 border-bronze/30",
  A: "text-leaf bg-leaf/10 border-leaf/25",
  B: "text-slate2 bg-slate2/10 border-slate2/25",
  C: "text-ink-faint bg-ink-faint/10 border-ink-faint/25",
};

export const TACTIC_TYPE_COLOR: Record<string, string> = {
  指挥: "bg-lake/12 text-lake",
  主动: "bg-cinnabar/12 text-cinnabar",
  突击: "bg-bronze/15 text-bronze",
  被动: "bg-leaf/12 text-leaf",
  内政: "bg-clay/12 text-clay",
  兵种: "bg-slate2/15 text-slate2",
  阵法: "bg-ink/10 text-ink-soft",
};
