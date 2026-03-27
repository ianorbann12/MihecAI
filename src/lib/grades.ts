import { Grade, GradeTier } from "@/types";

export interface GradeConfig {
  grade: Grade;
  label: string;
  emoji: string;
  tier: GradeTier;
  gradient: string;
}

export const grades: GradeConfig[] = [
  { grade: 1, label: "1. razred", emoji: "🌟", tier: "lower", gradient: "linear-gradient(135deg, #f472b6, #f43f5e)" },
  { grade: 2, label: "2. razred", emoji: "🌈", tier: "lower", gradient: "linear-gradient(135deg, #fb923c, #f59e0b)" },
  { grade: 3, label: "3. razred", emoji: "🦋", tier: "lower", gradient: "linear-gradient(135deg, #facc15, #f97316)" },
  { grade: 4, label: "4. razred", emoji: "🚀", tier: "middle", gradient: "linear-gradient(135deg, #a3e635, #22c55e)" },
  { grade: 5, label: "5. razred", emoji: "⭐", tier: "middle", gradient: "linear-gradient(135deg, #2dd4bf, #06b6d4)" },
  { grade: 6, label: "6. razred", emoji: "🔬", tier: "middle", gradient: "linear-gradient(135deg, #38bdf8, #3b82f6)" },
  { grade: 7, label: "7. razred", emoji: "💡", tier: "upper", gradient: "linear-gradient(135deg, #818cf8, #8b5cf6)" },
  { grade: 8, label: "8. razred", emoji: "🎯", tier: "upper", gradient: "linear-gradient(135deg, #a78bfa, #a855f7)" },
  { grade: 9, label: "9. razred", emoji: "🎓", tier: "upper", gradient: "linear-gradient(135deg, #e879f9, #ec4899)" },
];

export function getGradeConfig(grade: Grade): GradeConfig {
  return grades[grade - 1];
}

export function isValidGrade(n: number): n is Grade {
  return Number.isInteger(n) && n >= 1 && n <= 9;
}
