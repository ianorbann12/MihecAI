import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { ModeSelector } from "@/components/topic/ModeSelector";
import { getSubject } from "@/lib/subjects";
import { getTopic } from "@/lib/curriculum";
import { Grade, SubjectSlug } from "@/types";
import { isValidGrade } from "@/lib/grades";

export default async function ModeSelectionPage({
  params,
}: {
  params: Promise<{ grade: string; subject: string; topic: string }>;
}) {
  const { grade: gradeStr, subject: subjectSlug, topic: topicSlug } = await params;
  const grade = parseInt(gradeStr, 10);

  if (!isValidGrade(grade)) {
    notFound();
  }

  const subjectConfig = getSubject(subjectSlug);
  if (!subjectConfig || !subjectConfig.availableGrades.includes(grade as Grade)) {
    notFound();
  }

  const topic =
    topicSlug === "prosto"
      ? null
      : getTopic(subjectSlug as SubjectSlug, grade as Grade, topicSlug);

  if (topicSlug !== "prosto" && !topic) {
    notFound();
  }

  const basePath = `/razred/${grade}/predmet/${subjectSlug}/tema/${topicSlug}`;

  return (
    <>
      <Header
        backHref={`/razred/${grade}/predmet/${subjectSlug}`}
        title={topic?.name ?? subjectConfig.name}
        gradeDropdown={{ currentGrade: grade as Grade, subjectSlug }}
      />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12 overflow-y-auto">
        <ModeSelector
          basePath={basePath}
          topic={topic ?? null}
          subjectGradient={subjectConfig.gradient}
        />
      </main>
    </>
  );
}
