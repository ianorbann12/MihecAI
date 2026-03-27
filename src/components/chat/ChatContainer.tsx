"use client";

import { useChat } from "@ai-sdk/react";
import { useRef, useEffect, useState, useCallback } from "react";
import { SubjectSlug, Grade, getGradeTier } from "@/types";
import { SubjectConfig } from "@/types";
import { TUTOR_NAME } from "@/lib/config";
import { getSuggestedQuestions } from "@/lib/suggested-questions";
import { getTopicRazlagaSuggestions } from "@/lib/topic-suggestions";
import { getTopic } from "@/lib/curriculum";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";
import { Mascot } from "@/components/animations/Mascot";
import { Confetti } from "@/components/animations/Confetti";
import { motion } from "framer-motion";

export function ChatContainer({
  subject,
  grade,
  subjectConfig,
  topicSlug,
  topicName,
  mode,
}: {
  subject: SubjectSlug;
  grade: Grade;
  subjectConfig: SubjectConfig;
  topicSlug?: string;
  topicName?: string;
  mode?: "razlaga" | "vaje";
}) {
  const { messages, append, status } = useChat({
    api: "/api/chat",
    body: { subject, grade, topic: topicSlug, mode },
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const isLoading = status === "submitted" || status === "streaming";
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  // Confetti on first assistant response
  useEffect(() => {
    if (messages.length === 2 && messages[1].role === "assistant") {
      setConfettiTrigger((t) => t + 1);
    }
  }, [messages.length, messages]);

  const tier = getGradeTier(grade);
  const topicConfig = topicSlug && topicSlug !== "prosto" ? getTopic(subject, grade, topicSlug) : undefined;
  const suggestions = topicConfig
    ? getTopicRazlagaSuggestions(topicConfig, subject, grade)
    : getSuggestedQuestions(subject, tier);

  const handleSend = useCallback(
    (text: string) => {
      if (text.trim() && !isLoading) {
        append({ role: "user", content: text.trim() });
      }
    },
    [isLoading, append]
  );

  return (
    <div className="flex flex-col h-[calc(100dvh-4rem)]">
      <Confetti trigger={confettiTrigger} />

      <div ref={scrollRef} role="log" aria-label="Pogovor" className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center px-2">
            <div className="mb-4">
              <Mascot size="lg" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-2">
              {subject === "anglescina" ? `Hi! I'm ${TUTOR_NAME}! 👋` : `Živijo! Sem ${TUTOR_NAME}! 👋`}
            </h2>
            <p className="text-gray-500 mb-8 max-w-md text-base sm:text-lg">
              {mode === "vaje" && topicName && subject === "anglescina" ? (
                <>
                  Let&apos;s practice{" "}
                  <span className="font-bold" style={{ color: subjectConfig.color === "green" ? "#16a34a" : "#6366f1" }}>
                    {topicName.toLowerCase()}
                  </span>
                  ! Say &quot;start&quot; or try an exercise! ✏️
                </>
              ) : mode === "vaje" && topicName ? (
                <>
                  Pripravljam vaje za{" "}
                  <span className="font-bold" style={{ color: subjectConfig.color === "green" ? "#16a34a" : "#6366f1" }}>
                    {topicName.toLowerCase()}
                  </span>
                  . Reši nalogo ali reci &quot;začni&quot;! ✏️
                </>
              ) : mode === "razlaga" && topicName && subject === "anglescina" ? (
                <>
                  I&apos;ll explain{" "}
                  <span className="font-bold" style={{ color: subjectConfig.color === "green" ? "#16a34a" : "#6366f1" }}>
                    {topicName.toLowerCase()}
                  </span>
                  . Ask me anything! 📖
                </>
              ) : mode === "razlaga" && topicName ? (
                <>
                  Razložil ti bom{" "}
                  <span className="font-bold" style={{ color: subjectConfig.color === "green" ? "#16a34a" : "#6366f1" }}>
                    {topicName.toLowerCase()}
                  </span>
                  . Vprašaj me karkoli! 📖
                </>
              ) : topicName && subject === "anglescina" ? (
                <>
                  Today we&apos;re learning{" "}
                  <span className="font-bold" style={{ color: subjectConfig.color === "green" ? "#16a34a" : "#6366f1" }}>
                    {topicName.toLowerCase()}
                  </span>
                  . Ask me anything! 🌟
                </>
              ) : topicName ? (
                <>
                  Danes se učiva{" "}
                  <span className="font-bold" style={{ color: subjectConfig.color === "green" ? "#16a34a" : "#6366f1" }}>
                    {topicName.toLowerCase()}
                  </span>
                  . Vprašaj me karkoli! 🌟
                </>
              ) : subject === "anglescina" ? (
                <>
                  Your friendly helper for{" "}
                  <span className="font-bold" style={{ color: subjectConfig.color === "green" ? "#16a34a" : "#6366f1" }}>
                    English
                  </span>
                  . Ask me anything! 🌟
                </>
              ) : (
                <>
                  Tvoj prijazni pomočnik za{" "}
                  <span className="font-bold" style={{ color: subjectConfig.color === "green" ? "#16a34a" : "#6366f1" }}>
                    {subjectConfig.nameAccusative}
                  </span>
                  . Vprašaj me karkoli! 🌟
                </>
              )}
            </p>
            {suggestions.length > 0 && (
              <div className="flex flex-col gap-3 w-full max-w-sm">
                {suggestions.map((q, i) => (
                  <motion.button
                    key={q}
                    type="button"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 400, damping: 25 }}
                    whileHover={{ scale: 1.03, x: 4 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSend(q)}
                    className="w-full px-5 py-4 rounded-2xl bg-white border-2 border-gray-100 shadow-md text-base text-gray-700 active:bg-gray-50 transition-colors text-left touch-manipulation font-medium hover:border-indigo-200 hover:shadow-lg"
                  >
                    💬 {q}
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        )}

        {messages.map((message) => {
          const textContent =
            message.parts
              ?.filter(
                (p): p is { type: "text"; text: string } => p.type === "text"
              )
              .map((p) => p.text)
              .join("") ?? "";

          return (
            <ChatMessage
              key={message.id}
              role={message.role}
              content={textContent}
              subjectColor={subjectConfig.gradient}
            />
          );
        })}

        {isLoading &&
          messages[messages.length - 1]?.role !== "assistant" && (
            <TypingIndicator />
          )}
        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={handleSend} isLoading={isLoading} />
    </div>
  );
}
