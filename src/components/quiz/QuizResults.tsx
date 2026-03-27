"use client";

import { motion } from "framer-motion";
import { QuizQuestion } from "@/types/quiz";
import { RotateCcw, Check, X } from "lucide-react";
import { Mascot } from "@/components/animations/Mascot";

function getEmoji(pct: number): string {
  if (pct >= 90) return "🏆";
  if (pct >= 70) return "🌟";
  if (pct >= 50) return "💪";
  return "📚";
}

function getMessage(pct: number): string {
  if (pct >= 90) return "Odlično! Snov obvladaš!";
  if (pct >= 70) return "Zelo dobro! Še malo in bo!";
  if (pct >= 50) return "Dobro! Še malo vaje in bo super!";
  return "Ne skrbi, vaja dela mojstra!";
}

export function QuizResults({
  score,
  total,
  questions,
  answers,
  onRetry,
  subjectGradient,
}: {
  score: number;
  total: number;
  questions: QuizQuestion[];
  answers: (string | null)[];
  onRetry: () => void;
  subjectGradient: string;
}) {
  const pct = Math.round((score / total) * 100);

  return (
    <div className="w-full max-w-lg mx-auto px-4">
      {/* Score card */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 250, damping: 18 }}
        className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 text-center mb-6"
      >
        <div className="mb-4">
          <Mascot size="lg" />
        </div>
        <div className="text-6xl mb-3">{getEmoji(pct)}</div>
        <h2 className="text-3xl font-extrabold text-gray-800 mb-1">
          {score} / {total}
        </h2>
        <p className="text-lg text-gray-500 mb-4">{pct}% pravilno</p>
        <p className="text-xl font-bold text-gray-700">{getMessage(pct)}</p>
      </motion.div>

      {/* Question review */}
      <div className="space-y-3 mb-6">
        {questions.map((q, i) => {
          const correct = answers[i] === q.correctAnswer;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-2xl p-4 border-2 ${
                correct
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    correct ? "bg-green-500" : "bg-red-400"
                  }`}
                >
                  {correct ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <X className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-gray-800">
                    {q.question}
                  </p>
                  {!correct && (
                    <p className="text-xs text-gray-500 mt-1">
                      Pravilen odgovor: {q.correctAnswer}) {q.options.find((o) => o.label === q.correctAnswer)?.text}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Retry */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={onRetry}
        style={{ background: subjectGradient }}
        className="w-full py-4 rounded-2xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2 mb-8"
      >
        <RotateCcw className="w-5 h-5" />
        Poskusi znova
      </motion.button>
    </div>
  );
}
