"use client";

import Link from "next/link";
import * as Icons from "lucide-react";
import { SubjectConfig, Grade } from "@/types";
import { getSubjectsForGrade } from "@/lib/subjects";
import { LucideIcon } from "lucide-react";

function getIcon(name: string): LucideIcon {
  return (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.BookOpen;
}

export function SubjectGrid({ grade }: { grade: Grade }) {
  const available = getSubjectsForGrade(grade);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-2xl mx-auto w-full px-2">
      {available.map((subject: SubjectConfig, i: number) => {
        const Icon = getIcon(subject.icon);
        return (
          <Link key={subject.slug} href={`/razred/${grade}/predmet/${subject.slug}`}>
            <div
              style={{
                background: subject.gradient,
                animationDelay: `${i * 60}ms`,
              }}
              className="rounded-3xl p-6 sm:p-7 text-white shadow-xl hover:shadow-2xl active:scale-95 transition-all duration-100 cursor-pointer animate-pop touch-manipulation"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/25 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl font-extrabold truncate">{subject.name}</h3>
                  <p className="text-sm sm:text-base opacity-90 truncate">{subject.description}</p>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
