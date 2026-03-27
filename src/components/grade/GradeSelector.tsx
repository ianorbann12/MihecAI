"use client";

import Link from "next/link";
import { grades } from "@/lib/grades";

export function GradeSelector() {
  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-5 w-full max-w-lg mx-auto">
      {grades.map((g, i) => (
        <Link key={g.grade} href={`/razred/${g.grade}`}>
          <div
            style={{
              background: g.gradient,
              animationDelay: `${i * 60}ms`,
            }}
            className="rounded-3xl p-5 sm:p-7 text-white text-center shadow-xl hover:shadow-2xl active:scale-90 transition-all duration-100 cursor-pointer min-h-[110px] sm:min-h-[130px] flex flex-col items-center justify-center animate-pop touch-manipulation"
          >
            <span className="text-3xl sm:text-4xl mb-1 block">{g.emoji}</span>
            <span className="text-3xl sm:text-4xl font-extrabold">{g.grade}</span>
            <span className="text-xs font-semibold opacity-90 mt-1">razred</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
