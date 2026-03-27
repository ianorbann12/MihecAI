"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import { grades } from "@/lib/grades";
import { getSubjectsForGrade } from "@/lib/subjects";
import { Grade } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

export function GradeDropdown({
  currentGrade,
  subjectSlug,
}: {
  currentGrade: Grade;
  subjectSlug?: string;
}) {
  const [open, setOpen] = useState(false);
  const [expandedGrade, setExpandedGrade] = useState<Grade | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClick(e: Event) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setExpandedGrade(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
    };
  }, []);

  function navigateGrade(grade: Grade) {
    setOpen(false);
    setExpandedGrade(null);
    router.push(`/razred/${grade}`);
  }

  function navigateSubject(grade: Grade, slug: string) {
    setOpen(false);
    setExpandedGrade(null);
    router.push(`/razred/${grade}/predmet/${slug}`);
  }

  function toggleGrade(grade: Grade) {
    setExpandedGrade(expandedGrade === grade ? null : grade);
  }

  const current = grades.find((g) => g.grade === currentGrade)!;

  return (
    <div ref={ref} className="relative ml-auto">
      <button
        type="button"
        onClick={() => {
          setOpen(!open);
          if (open) setExpandedGrade(null);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Izberi razred — trenutno ${currentGrade}. razred`}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold hover:bg-indigo-200 active:scale-95 transition-all"
      >
        <span>{current.emoji}</span>
        <span>{currentGrade}. razred</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 min-w-[160px] sm:min-w-[180px] max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto"
          >
            {grades.map((g) => {
              const isExpanded = expandedGrade === g.grade;
              const subjects = getSubjectsForGrade(g.grade);

              return (
                <div key={g.grade}>
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => navigateGrade(g.grade)}
                      className={`flex-1 flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        g.grade === currentGrade
                          ? "bg-indigo-100 text-indigo-700"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="text-lg">{g.emoji}</span>
                      <span>{g.grade}. razred</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleGrade(g.grade)}
                      className="p-2.5 rounded-lg hover:bg-gray-100 active:scale-90 transition-all mr-1"
                    >
                      <ChevronRight
                        className={`w-4 h-4 text-gray-400 transition-transform ${
                          isExpanded ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="ml-4 pl-3 border-l-2 border-gray-100 py-1 space-y-0.5">
                          {subjects.map((s) => (
                            <button
                              key={s.slug}
                              type="button"
                              onClick={() => navigateSubject(g.grade, s.slug)}
                              className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                                g.grade === currentGrade && s.slug === subjectSlug
                                  ? "bg-indigo-50 text-indigo-700"
                                  : "text-gray-600 hover:bg-gray-50 active:scale-95"
                              }`}
                            >
                              <span
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                style={{
                                  background: s.gradient,
                                }}
                              />
                              <span className="truncate">{s.name}</span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
