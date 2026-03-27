"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, PencilRuler } from "lucide-react";
import { CurriculumTopic } from "@/lib/curriculum";

export function ModeSelector({
  basePath,
  topic,
  subjectGradient,
}: {
  basePath: string;
  topic: CurriculumTopic | null;
  subjectGradient: string;
}) {
  return (
    <div className="flex flex-col gap-5 w-full max-w-md mx-auto px-4">
      {topic && (
        <div className="text-center mb-2">
          <span
            className="inline-block text-5xl mb-3"
          >
            {topic.emoji}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800">
            {topic.name}
          </h2>
          <p className="text-gray-500 mt-1">{topic.description}</p>
        </div>
      )}

      <Link href={`${basePath}/razlaga`}>
        <motion.div
          whileHover={{ scale: 1.03, y: -3 }}
          whileTap={{ scale: 0.96 }}
          style={{ background: subjectGradient }}
          className="rounded-3xl p-6 sm:p-8 text-white shadow-xl cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/25 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold">Razlaga snovi</h3>
              <p className="text-sm sm:text-base opacity-90 mt-1">
                Mihec ti razloži snov korak za korakom
              </p>
            </div>
          </div>
        </motion.div>
      </Link>

      <Link href={`${basePath}/vaje`}>
        <motion.div
          whileHover={{ scale: 1.03, y: -3 }}
          whileTap={{ scale: 0.96 }}
          className="rounded-3xl p-6 sm:p-8 bg-white border-2 border-gray-100 shadow-xl cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div
              style={{ background: subjectGradient }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
            >
              <PencilRuler className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-gray-800">Interaktivne vaje</h3>
              <p className="text-sm sm:text-base text-gray-500 mt-1">
                Reši naloge in preveri znanje
              </p>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}
