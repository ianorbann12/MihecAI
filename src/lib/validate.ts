import { z } from "zod";

const slug = z
  .string()
  .max(100)
  .regex(/^[a-z0-9-]+$/i, "Neveljaven slug.");

const chatMessageSchema = z.object({
  id: z.string().max(100).optional(),
  role: z.enum(["user", "assistant", "system", "data"]),
  content: z.string().max(10_000),
  createdAt: z.coerce.date().optional(),
});

export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1).max(50),
  subject: slug.max(50),
  grade: z.number().int().min(1).max(9),
  topic: slug.optional(),
  mode: z.enum(["razlaga", "vaje"]).optional(),
});

export const quizRequestSchema = z.object({
  subject: slug.max(50),
  grade: z.number().int().min(1).max(9),
  topic: slug.optional(),
  difficulty: z.string().max(300).optional(),
  numQuestions: z.number().int().min(3).max(15).optional(),
});

/**
 * Strip characters that could be used to break out of a quoted string
 * interpolated into an LLM prompt (newlines, quotes, backticks, control chars).
 */
export function sanitizePromptInput(input: string, max = 300): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/["`]/g, "'")
    .slice(0, max)
    .trim();
}

const quizOptionSchema = z.object({
  label: z.enum(["A", "B", "C", "D"]),
  text: z.string().max(500),
});

const quizQuestionSchema = z.object({
  question: z.string().max(1000),
  options: z.array(quizOptionSchema).length(4),
  correctAnswer: z.enum(["A", "B", "C", "D"]),
  explanation: z.string().max(1000),
});

export const quizResponseSchema = z.object({
  questions: z.array(quizQuestionSchema).min(1).max(15),
});
