"use client";

import { useState } from "react";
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

  const topicConfig = topicSlug !== "prosto" ? getTopic(subject, grade, topicSlug) : undefined;
  const vajeSuggestions = topicConfig
    ? getTopicVajeSuggestions(topicConfig, subject, grade)
    : ["Vse mi dela težave", "Samo osnove", "Zahtevnejše naloge"];
  const vajePlaceholder = topicConfig
    ? getTopicVajePlaceholder(topicConfig, subject, grade)
    : "Opiši, kaj ti dela težave...";

  async function handleStart(difficulty: string, numQuestions?: number) {
    setPhase("loading");
    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          grade,
          topic: topicSlug,
          difficulty,
          numQuestions,
        }),
      });
      const data = await res.json();
      if (!data.questions || !Array.isArray(data.questions) || data.questions.length === 0) {
        setError("Nisem uspel pripraviti vaj. Poskusi znova!");
        setPhase("input");
        return;
      }
      setQuestions(data.questions);
      setAnswers(new Array(data.questions.length).fill(null));
      setCurrentIndex(0);
      setError(null);
      setPhase("quiz");
    } catch {
      setError("Prišlo je do napake. Poskusi znova!");
      setPhase("input");
    }
  }

  function handleAnswer(label: string) {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = label;
    setAnswers(newAnswers);

    if (label === questions[currentIndex].correctAnswer) {
      setConfettiTrigger((t) => t + 1);
    }
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setPhase("results");
    }
  }

  function handleRetry() {
    setPhase("input");
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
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

        {phase === "quiz" && questions[currentIndex] && (
          <QuizCard
            question={questions[currentIndex]}
            questionNumber={currentIndex + 1}
            totalQuestions={questions.length}
            selectedAnswer={answers[currentIndex]}
            onAnswer={handleAnswer}
            onNext={handleNext}
            subjectGradient={subjectConfig.gradient}
          />
        )}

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
