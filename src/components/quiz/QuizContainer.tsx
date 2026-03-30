"use client";

import { useState, useEffect } from "react";
import { SubjectSlug, Grade } from "@/types";
import { SubjectConfig } from "@/types";
import { QuizQuestion } from "@/types/quiz";
import { QuizInput } from "./QuizInput";
import { QuizCard } from "./QuizCard";
import { QuizResults } from "./QuizResults";
import { Confetti } from "@/components/animations/Confetti";
import { getTopicVajeSuggestions, getTopicVajePlaceholder } from "@/lib/topic-suggestions";
import { getTopic } from "@/lib/curriculum";

type Phase = "input" | "loading" | "quiz" | "results";

/** Parse complete question objects from a partial JSON stream. */
function extractQuestions(text: string): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  const arrIdx = text.indexOf('"questions"');
  if (arrIdx === -1) return questions;
  const bracketStart = text.indexOf("[", arrIdx);
  if (bracketStart === -1) return questions;

  let depth = 0;
  let objStart = -1;

  for (let i = bracketStart + 1; i < text.length; i++) {
    const ch = text[i];
    // skip strings so braces inside strings don't confuse us
    if (ch === '"') {
      i++;
      while (i < text.length && text[i] !== '"') {
        if (text[i] === "\\") i++;
        i++;
      }
      continue;
    }
    if (ch === "{") {
      if (depth === 0) objStart = i;
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0 && objStart !== -1) {
        try {
          const obj = JSON.parse(text.slice(objStart, i + 1));
          if (obj.question && Array.isArray(obj.options) && obj.correctAnswer) {
            questions.push(obj as QuizQuestion);
          }
        } catch {
          /* incomplete object — wait for more data */
        }
        objStart = -1;
      }
    }
  }

  return questions;
}

export function QuizContainer({
  subject,
  grade,
  subjectConfig,
  topicSlug,
  topicName,
}: {
  subject: SubjectSlug;
  grade: Grade;
  subjectConfig: SubjectConfig;
  topicSlug: string;
  topicName?: string;
}) {
  const [phase, setPhase] = useState<Phase>("input");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [totalExpected, setTotalExpected] = useState(0);
  const [streaming, setStreaming] = useState(false);

  const topicConfig =
    topicSlug !== "prosto" ? getTopic(subject, grade, topicSlug) : undefined;
  const vajeSuggestions = topicConfig
    ? getTopicVajeSuggestions(topicConfig, subject, grade)
    : ["Vse mi dela težave", "Samo osnove", "Zahtevnejše naloge"];
  const vajePlaceholder = topicConfig
    ? getTopicVajePlaceholder(topicConfig, subject, grade)
    : "Opiši, kaj ti dela težave...";

  // If streaming ended with fewer questions than expected and user already
  // advanced past the last one, go straight to results.
  useEffect(() => {
    if (phase === "quiz" && !streaming && currentIndex >= questions.length) {
      setPhase("results");
    }
  }, [phase, streaming, currentIndex, questions.length]);

  async function handleStart(difficulty: string, numQuestions?: number) {
    const expected = numQuestions || 3;
    setPhase("loading");
    setTotalExpected(expected);
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
    setError(null);
    setStreaming(true);

    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, grade, topic: topicSlug, difficulty, numQuestions }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Prišlo je do napake. Poskusi znova!");
        setPhase("input");
        setStreaming(false);
        return;
      }

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";
      let parsedCount = 0;
      let shownFirst = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });

        const parsed = extractQuestions(accumulated);
        if (parsed.length > parsedCount) {
          parsedCount = parsed.length;
          setQuestions([...parsed]);
          setAnswers((prev) => {
            const next = [...prev];
            while (next.length < parsed.length) next.push(null);
            return next;
          });
          if (!shownFirst) {
            shownFirst = true;
            setPhase("quiz");
          }
        }
      }

      // Final parse after stream ends
      const final = extractQuestions(accumulated);
      if (final.length === 0) {
        setError("Nisem uspel pripraviti vaj. Poskusi znova!");
        setPhase("input");
        setStreaming(false);
        return;
      }
      setQuestions([...final]);
      setAnswers((prev) => {
        const next = [...prev];
        while (next.length < final.length) next.push(null);
        return next.slice(0, final.length);
      });
      if (final.length < expected) setTotalExpected(final.length);
      setStreaming(false);
    } catch {
      setError("Prišlo je do napake. Poskusi znova!");
      setPhase("input");
      setStreaming(false);
    }
  }

  function handleAnswer(label: string) {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = label;
      return next;
    });
    if (label === questions[currentIndex]?.correctAnswer) {
      setConfettiTrigger((t) => t + 1);
    }
  }

  function handleNext() {
    if (currentIndex + 1 >= totalExpected) {
      setPhase("results");
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function handleRetry() {
    setPhase("input");
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
    setTotalExpected(0);
    setStreaming(false);
  }

  const score = answers.filter(
    (a, i) => a === questions[i]?.correctAnswer
  ).length;

  return (
    <div className="flex-1 flex flex-col h-[calc(100dvh-4rem)]">
      <Confetti trigger={confettiTrigger} />

      <div className="flex-1 overflow-y-auto p-4 flex items-center justify-center">
        {phase === "input" && (
          <QuizInput
            onStart={handleStart}
            topicName={topicName}
            subjectGradient={subjectConfig.gradient}
            error={error}
            suggestions={vajeSuggestions}
            placeholder={vajePlaceholder}
          />
        )}

        {phase === "loading" && (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center mx-auto mb-4 shadow-lg animate-bounce-in">
              <span className="text-4xl">🐻</span>
            </div>
            <p className="text-xl font-bold text-gray-700">
              Pripravljam vaje...
            </p>
            <p className="text-gray-400 mt-1">Samo trenutek!</p>
          </div>
        )}

        {phase === "quiz" &&
          (questions[currentIndex] ? (
            <QuizCard
              question={questions[currentIndex]}
              questionNumber={currentIndex + 1}
              totalQuestions={totalExpected}
              selectedAnswer={answers[currentIndex]}
              onAnswer={handleAnswer}
              onNext={handleNext}
              subjectGradient={subjectConfig.gradient}
            />
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center mx-auto mb-4 shadow-lg animate-pulse">
                <span className="text-3xl">🐻</span>
              </div>
              <p className="text-lg font-bold text-gray-600">
                Nalagam naslednje vprašanje...
              </p>
            </div>
          ))}

        {phase === "results" && (
          <QuizResults
            score={score}
            total={questions.length}
            questions={questions}
            answers={answers}
            onRetry={handleRetry}
            subjectGradient={subjectConfig.gradient}
          />
        )}
      </div>
    </div>
  );
}
