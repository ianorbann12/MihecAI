import { z } from "zod";

export const chatRequestSchema = z.object({
  messages: z.array(z.any()),
  subject: z.string().max(50),
  grade: z.number().int().min(1).max(9),
  topic: z.string().max(100).optional(),
  mode: z.enum(["razlaga", "vaje"]).optional(),
});

export const quizRequestSchema = z.object({
  subject: z.string().max(50),
  grade: z.number().int().min(1).max(9),
  topic: z.string().max(100).optional(),
  difficulty: z.string().max(500).optional(),
  numQuestions: z.number().int().min(3).max(15).optional(),
});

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
