"use client";

import Link from "next/link";
import { Grade, SubjectSlug } from "@/types";
import { getTopics, CurriculumTopic } from "@/lib/curriculum";

export function TopicGrid({
  grade,
  subject,
  subjectGradient,
}: {
  grade: Grade;
  subject: SubjectSlug;
  subjectGradient: string;
}) {
  const topics = getTopics(subject, grade);

  if (topics.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">Za ta predmet in razred še ni poglavij.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto w-full px-2">
      {topics.map((topic: CurriculumTopic, i: number) => (
        <Link key={topic.slug} href={`/razred/${grade}/predmet/${subject}/tema/${topic.slug}`}>
          <div
            style={{ animationDelay: `${i * 50}ms` }}
            className="rounded-2xl p-5 sm:p-6 bg-white border-2 border-gray-100 shadow-md hover:shadow-xl active:scale-95 transition-all duration-100 cursor-pointer animate-pop touch-manipulation"
          >
            <div className="flex items-center gap-3.5">
              <div
                style={{ background: subjectGradient }}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm"
              >
                <span className="text-2xl sm:text-3xl">{topic.emoji}</span>
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-gray-800 truncate">
                  {topic.name}
                </h3>
                <p className="text-sm text-gray-500 truncate">
                  {topic.description}
                </p>
              </div>
            </div>
          </div>
        </Link>
      ))}

      {/* Prosto učenje — brez teme */}
      <Link href={`/razred/${grade}/predmet/${subject}/tema/prosto`}>
        <div
          style={{ animationDelay: `${topics.length * 50}ms` }}
          className="rounded-2xl p-5 sm:p-6 border-2 border-dashed border-gray-200 bg-gray-50 hover:bg-white shadow-sm hover:shadow-md active:scale-95 transition-all duration-100 cursor-pointer animate-pop touch-manipulation"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gray-100 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl sm:text-3xl">💬</span>
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-600">
                Prosto učenje
              </h3>
              <p className="text-sm text-gray-400">
                Vprašaj karkoli o tem predmetu
              </p>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
