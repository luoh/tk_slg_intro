import { IconBook, IconSwords, IconScroll, IconArmor, IconFlag, IconUsers } from "@/components/icons";
import type { ComponentType, SVGProps } from "react";

export type NavItem = {
  href: string;
  label: string;
  sub: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const NAV: NavItem[] = [
  { href: "/", label: "封面", sub: "书籍总览与数据说明", icon: IconBook },
  { href: "/generals", label: "武将列表", sub: "112 位五星武将全图鉴", icon: IconSwords },
  { href: "/tactics", label: "战法列表", sub: "209 条战法（含事件战法）", icon: IconScroll },
  { href: "/equipment", label: "装备库", sub: "装备图鉴 · 专属特技对比", icon: IconArmor },
  { href: "/teams", label: "推荐队伍", sub: "1,336 支赛季阵容", icon: IconUsers },
  { href: "/seasons", label: "赛季及剧本列表", sub: "S1–S29 赛季与剧本", icon: IconFlag },
];
