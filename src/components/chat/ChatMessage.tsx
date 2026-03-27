"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import { MascotAvatar } from "@/components/animations/Mascot";

export function ChatMessage({
  role,
  content,
  subjectColor,
}: {
  role: string;
  content: string;
  subjectColor: string;
}) {
  const isAssistant = role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 30, duration: 0.2 }}
      className={`flex gap-3 ${isAssistant ? "justify-start" : "justify-end"}`}
    >
      {isAssistant && (
        <MascotAvatar gradient={subjectColor} className="mt-1" />
      )}
      <div
        className={`
          max-w-[80%] px-4 py-3 text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words shadow-md
          ${
            isAssistant
              ? "bg-white text-gray-800 rounded-3xl rounded-tl-lg border border-gray-100"
              : "bg-gradient-to-br from-indigo-500 to-purple-500 text-white rounded-3xl rounded-tr-lg"
          }
        `}
      >
        {content}
      </div>
      {!isAssistant && (
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-200 to-purple-200 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
          <User className="w-4 h-4 text-indigo-600" />
        </div>
      )}
    </motion.div>
  );
}
