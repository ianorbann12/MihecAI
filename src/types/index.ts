export type Grade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type SubjectSlug =
  | "matematika"
  | "slovenscina"
  | "anglescina"
  | "spoznavanje-okolja"
  | "druzba"
  | "naravoslovje-in-tehnika"
  | "zgodovina"
  | "geografija"
  | "biologija"
  | "kemija"
  | "fizika"
  | "gospodinjstvo"
  | "likovna-umetnost"
  | "glasbena-umetnost";

export interface SubjectConfig {
  slug: SubjectSlug;
  name: string;
  nameAccusative: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  availableGrades: Grade[];
}

export type GradeTier = "lower" | "middle" | "upper";

export function getGradeTier(grade: Grade): GradeTier {
  if (grade <= 3) return "lower";
  if (grade <= 6) return "middle";
  return "upper";
}
