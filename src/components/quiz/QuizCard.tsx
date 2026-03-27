"use client";

import { motion, AnimatePresence } from "framer-motion";
import { QuizQuestion } from "@/types/quiz";
import { Check, X, ArrowRight } from "lucide-react";

const optionColors = {
  A: { bg: "bg-blue-50", border: "border-blue-200", hover: "hover:bg-blue-100", text: "text-blue-700", badge: "bg-blue-500" },
  B: { bg: "bg-emerald-50", border: "border-emerald-200", hover: "hover:bg-emerald-100", text: "text-emerald-700", badge: "bg-emerald-500" },
  C: { bg: "bg-amber-50", border: "border-amber-200", hover: "hover:bg-amber-100", text: "text-amber-700", badge: "bg-amber-500" },
  D: { bg: "bg-purple-50", border: "border-purple-200", hover: "hover:bg-purple-100", text: "text-purple-700", badge: "bg-purple-500" },
};

export function QuizCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswer,
  onNext,
  subjectGradient,
}: {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  onAnswer: (label: string) => void;
  onNext: () => void;
  subjectGradient: string;
}) {
  const answered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <motion.div
      key={questionNumber}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="w-full max-w-lg mx-auto px-4"
      onKeyDown={(e) => {
        if (selectedAnswer !== null) return;
        const key = e.key.toUpperCase();
        if (["A", "B", "C", "D"].includes(key)) {
          onAnswer(key);
        }
      }}
      tabIndex={0}
      role="group"
      aria-label={`Vprašanje ${questionNumber} od ${totalQuestions}`}
    >
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-gray-500">
            Vprašanje {questionNumber} / {totalQuestions}
          </span>
          <span className="text-sm font-bold text-gray-400">
            {Math.round((questionNumber / totalQuestions) * 100)}%
          </span>
        </div>
        <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: subjectGradient }}
            initial={{ width: `${((questionNumber - 1) / totalQuestions) * 100}%` }}
            animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-5">
        <p className="text-lg sm:text-xl font-bold text-gray-800 leading-relaxed">
          {question.question}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-5">
        {question.options.map((option) => {
          const colors = optionColors[option.label];
          const isSelected = selectedAnswer === option.label;
          const isCorrectOption = option.label === question.correctAnswer;

          let stateClass = "";
          if (answered) {
            if (isCorrectOption) {
              stateClass = "border-green-400 bg-green-50 ring-2 ring-green-300";
            } else if (isSelected && !isCorrect) {
              stateClass = "border-red-300 bg-red-50 ring-2 ring-red-200";
            } else {
              stateClass = "opacity-50";
            }
          }

          return (
            <motion.button
              key={option.label}
              type="button"
              whileHover={!answered ? { scale: 1.02, x: 4 } : undefined}
              whileTap={!answered ? { scale: 0.97 } : undefined}
              onClick={() => !answered && onAnswer(option.label)}
              disabled={answered}
              className={`w-full flex items-center gap-4 p-4 sm:p-5 rounded-2xl border-2 text-left transition-all ${
                answered
                  ? stateClass
                  : `${colors.bg} ${colors.border} ${colors.hover} active:scale-[0.97]`
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-lg flex-shrink-0 ${
                  answered && isCorrectOption
                    ? "bg-green-500"
                    : answered && isSelected && !isCorrect
                    ? "bg-red-400"
                    : colors.badge
                }`}
              >
                {answered && isCorrectOption ? (
                  <Check className="w-5 h-5" />
                ) : answered && isSelected && !isCorrect ? (
                  <X className="w-5 h-5" />
                ) : (
                  option.label
                )}
              </span>
              <span
                className={`text-base sm:text-lg font-semibold ${
                  answered ? "text-gray-700" : colors.text
                }`}
              >
                {option.text}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Feedback + Next */}
      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div
              className={`rounded-2xl p-5 mb-4 ${
                isCorrect
                  ? "bg-green-50 border-2 border-green-200"
                  : "bg-red-50 border-2 border-red-200"
              }`}
            >
              <p className="font-bold text-lg mb-1">
                {isCorrect ? "Pravilno! 🎉" : "Ni pravilno 😊"}
              </p>
              <p className="text-sm text-gray-600">
                {question.explanation}
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={onNext}
              style={{ background: subjectGradient }}
              className="w-full py-4 rounded-2xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2"
            >
              {questionNumber < totalQuestions ? (
                <>
                  Naprej <ArrowRight className="w-5 h-5" />
                </>
              ) : (
                "Poglej rezultate 🏆"
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
