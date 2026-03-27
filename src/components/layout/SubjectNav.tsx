"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Grade, SubjectSlug } from "@/types";
import { getSubjectsForGrade } from "@/lib/subjects";

export function SubjectNav({
  grade,
  currentSubject,
}: {
  grade: Grade;
  currentSubject: SubjectSlug;
}) {
  const subjects = getSubjectsForGrade(grade);
  const currentIndex = subjects.findIndex((s) => s.slug === currentSubject);
  const next = subjects[currentIndex + 1] ?? subjects[0];

  return (
    <Link
      href={`/razred/${grade}/predmet/${next.slug}`}
      className="hidden sm:flex fixed right-2 top-1/2 -translate-y-1/2 z-40 items-center gap-1 pl-2 pr-1.5 py-3 rounded-2xl bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg hover:shadow-xl active:scale-90 transition-all group"
    >
      <span className="text-xs font-bold text-gray-500 max-w-[60px] truncate group-hover:text-indigo-600 transition-colors">
        {next.name}
      </span>
      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
    </Link>
  );
}
