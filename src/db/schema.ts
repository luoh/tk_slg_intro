import {
  pgTable,
  varchar,
  integer,
  text,
  jsonb,
  serial,
} from "drizzle-orm/pg-core";
import type { TeamMember } from "../lib/types";

export const generals = pgTable("generals", {
  id: varchar("id", { length: 32 }).primaryKey(),
  name: varchar("name", { length: 32 }).notNull(),
  faction: varchar("faction", { length: 8 }).notNull().default("群"),
  stars: integer("stars").notNull().default(5),
  cost: integer("cost").notNull().default(0),
  tags: text("tags").notNull().default(""),
  season: text("season").notNull().default(""),
  bio: text("bio").notNull().default(""),
  power: integer("power").notNull().default(0),
  intel: integer("intel").notNull().default(0),
  lead: integer("lead").notNull().default(0),
  speed: integer("speed").notNull().default(0),
  politics: integer("politics").notNull().default(0),
  charm: integer("charm").notNull().default(0),
  aptCavalry: varchar("apt_cavalry", { length: 2 }).notNull().default("C"),
  aptShield: varchar("apt_shield", { length: 2 }).notNull().default("C"),
  aptArchery: varchar("apt_archery", { length: 2 }).notNull().default("C"),
  aptSpear: varchar("apt_spear", { length: 2 }).notNull().default("C"),
  aptSiege: varchar("apt_siege", { length: 2 }).notNull().default("C"),
  innateTactic: text("innate_tactic").notNull().default(""),
  innateTacticDesc: text("innate_tactic_desc").notNull().default(""),
  legacyTactic: text("legacy_tactic").notNull().default(""),
  legacyTacticDesc: text("legacy_tactic_desc").notNull().default(""),
  bonds: jsonb("bonds").$type<{ name: string; desc: string }[]>().notNull().default([]),
  portraitUrl: text("portrait_url").notNull().default(""),
  iconUrl: text("icon_url").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const tactics = pgTable("tactics", {
  id: varchar("id", { length: 32 }).primaryKey(),
  name: varchar("name", { length: 32 }).notNull(),
  quality: varchar("quality", { length: 4 }).notNull().default("B"),
  type: varchar("type", { length: 16 }).notNull().default("主动"),
  target: text("target").notNull().default(""),
  effect: text("effect").notNull().default(""),
  analysis: text("analysis").notNull().default(""),
  source: text("source").notNull().default("自带战法"),
  sourceGeneral: text("source_general").notNull().default(""),
  troopLimit: text("troop_limit").notNull().default(""),
  season: text("season").notNull().default(""),
  iconUrl: text("icon_url").notNull().default(""),
});

export const equipment = pgTable("equipment", {
  id: varchar("id", { length: 32 }).primaryKey(),
  name: varchar("name", { length: 32 }).notNull(),
  quality: varchar("quality", { length: 8 }).notNull().default("凡品"),
  slot: varchar("slot", { length: 8 }).notNull().default("宝物"),
  intro: text("intro").notNull().default(""),
  exclusiveSkill: text("exclusive_skill").notNull().default(""),
  exclusiveSkillDesc: text("exclusive_skill_desc").notNull().default(""),
  normalSkills: text("normal_skills").notNull().default(""),
  iconUrl: text("icon_url").notNull().default(""),
});

export const teams = pgTable("teams", {
  id: varchar("id", { length: 128 }).primaryKey(),
  name: varchar("name", { length: 64 }).notNull(),
  tier: varchar("tier", { length: 8 }).notNull().default(""),
  score: integer("score").notNull().default(0),
  seasonCode: varchar("season_code", { length: 24 }).notNull().default(""),
  seasonName: varchar("season_name", { length: 64 }).notNull().default(""),
  faction: varchar("faction", { length: 16 }).notNull().default(""),
  troop: varchar("troop", { length: 8 }).notNull().default(""),
  summary: text("summary").notNull().default(""),
  members: jsonb("members").$type<TeamMember[]>().notNull().default([]),
  sourceUrl: text("source_url").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const seasons = pgTable("seasons", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 16 }).notNull(),
  name: varchar("name", { length: 48 }).notNull(),
  era: text("era").notNull().default(""),
  kind: varchar("kind", { length: 16 }).notNull().default("赛季"),
  description: text("description").notNull().default(""),
  orderIndex: integer("order_index").notNull().default(0),
});
