"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mascot } from "@/components/animations/Mascot";
import { Send } from "lucide-react";

export function QuizInput({
  onStart,
  topicName,
  subjectGradient,
  error,
  suggestions,
  placeholder,
}: {
  onStart: (difficulty: string, numQuestions: number) => void;
  topicName?: string;
  subjectGradient: string;
  error?: string | null;
  suggestions: string[];
  placeholder: string;
}) {
  const [input, setInput] = useState("");
  const [numQuestions, setNumQuestions] = useState(3);

  return (
    <div className="w-full max-w-md mx-auto text-center px-4">
      <div className="mb-6">
        <Mascot size="lg" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-2">
        Kaj ti dela težave? 🤔
      </h2>
      <p className="text-gray-500 mb-8 text-base sm:text-lg">
        {topicName
          ? `Povej mi, kaj ti ne gre pri temi ${topicName.toLowerCase()}, pa ti pripravim vaje!`
          : "Povej mi, kaj ti ne gre, pa ti pripravim vaje!"}
      </p>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-2xl bg-red-50 border-2 border-red-200 text-red-700 text-sm font-semibold">
          {error}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onStart(input.trim(), numQuestions);
        }}
        className="space-y-4"
      >
        <label htmlFor="quiz-difficulty" className="sr-only">Opiši kaj ti dela težave</label>
        <textarea
          id="quiz-difficulty"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border-2 border-gray-200 px-5 py-4 text-base focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 placeholder:text-gray-400 resize-none shadow-sm"
          rows={2}
        />

        <div className="flex items-center justify-center gap-3">
          <label htmlFor="num-questions" className="text-sm font-semibold text-gray-600 whitespace-nowrap">
            Število vprašanj:
          </label>
          <div className="flex items-center gap-2">
            {[3, 5, 7, 10, 15].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setNumQuestions(n)}
                className={`w-10 h-10 rounded-full text-sm font-bold transition-all ${
                  numQuestions === n
                    ? "text-white shadow-md scale-110"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                style={numQuestions === n ? { background: subjectGradient } : undefined}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            style={{ background: subjectGradient }}
            className="w-full py-4 rounded-2xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            {input.trim() ? "Pripravi vaje" : "Pripravi vaje za vso snov"}
          </motion.button>
        </div>
      </form>

      <div className="mt-6 flex flex-wrap gap-2 justify-center">
        {suggestions.map((suggestion) => (
          <motion.button
            key={suggestion}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => onStart(suggestion, numQuestions)}
            className="px-4 py-2 rounded-full bg-gray-100 text-sm font-semibold text-gray-600 hover:bg-gray-200 transition-colors"
          >
            {suggestion}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
