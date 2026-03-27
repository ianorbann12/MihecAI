"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { APP_NAME } from "@/lib/config";
import { GradeDropdown } from "./GradeDropdown";
import { Grade } from "@/types";

export function Header({
  backHref,
  title,
  badge,
  gradeDropdown,
}: {
  backHref?: string;
  title?: string;
  badge?: string;
  gradeDropdown?: { currentGrade: Grade; subjectSlug?: string };
}) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-3">
        {backHref && (
          <Link
            href={backHref}
            aria-label="Nazaj"
            className="p-2.5 -ml-1 rounded-xl hover:bg-gray-100 active:scale-90 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
        )}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center shadow-md">
            <span className="text-lg leading-none block translate-y-[1px]">🐻</span>
          </div>
          <span className="font-extrabold text-gray-800 text-lg truncate max-w-[140px] sm:max-w-none">
            {title ?? APP_NAME}
          </span>
        </Link>
        {gradeDropdown ? (
          <GradeDropdown
            currentGrade={gradeDropdown.currentGrade}
            subjectSlug={gradeDropdown.subjectSlug}
          />
        ) : badge ? (
          <span className="ml-auto px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold">
            {badge}
          </span>
        ) : null}
      </div>
    </header>
  );
}
