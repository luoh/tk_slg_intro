import { imageName } from "./types";

export const EQUIPMENT_SLOTS = ["武器", "防具", "坐骑", "宝物"] as const;

export const EQUIPMENT_SLOT_TONES: Record<string, string> = {
  武器: "border-cinnabar/25 bg-cinnabar/10 text-cinnabar-deep",
  防具: "border-lake/25 bg-lake/10 text-lake",
  坐骑: "border-bronze/30 bg-bronze/10 text-bronze",
  宝物: "border-leaf/25 bg-leaf/10 text-leaf",
};

/** 官网字段有的用斜杠，有的用空格分隔。 */
export function splitEquipmentSkills(value: string): string[] {
  return value.split(/[\/、\s]+/u).map((skill) => skill.trim()).filter(Boolean);
}

export function localEquipmentDetailImage(id: string): string {
  return `/images/equipment-detail/${imageName("equipment", id)}.png`;
}
