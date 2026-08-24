export default interface Skill {
  key: string;
  list: SkillItem[];
}

export type SkillItem = { name: string; level: number };
