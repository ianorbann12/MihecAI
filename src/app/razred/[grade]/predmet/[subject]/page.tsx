import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { TopicGrid } from "@/components/topic/TopicGrid";
import { getSubject } from "@/lib/subjects";
import { Grade, SubjectSlug } from "@/types";
import { isValidGrade } from "@/lib/grades";

export default async function TopicSelectionPage({
  params,
}: {
  params: Promise<{ grade: string; subject: string }>;
}) {
  const { grade: gradeStr, subject: subjectSlug } = await params;
  const grade = parseInt(gradeStr, 10);

  if (!isValidGrade(grade)) {
    notFound();
  }

  const subjectConfig = getSubject(subjectSlug);
  if (!subjectConfig || !subjectConfig.availableGrades.includes(grade as Grade)) {
    notFound();
  }

  return (
    <>
      <Header
        backHref={`/razred/${grade}`}
        title={subjectConfig.name}
        gradeDropdown={{ currentGrade: grade as Grade, subjectSlug }}
      />
      <main className="flex-1 px-4 py-6 sm:py-10 overflow-y-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-3">
            Izberi poglavje 📖
          </h1>
          <p className="text-gray-500 text-lg">
            Kaj bi se rada učila pri predmetu {subjectConfig.nameAccusative}?
          </p>
        </div>
        <TopicGrid
          grade={grade as Grade}
          subject={subjectSlug as SubjectSlug}
          subjectGradient={subjectConfig.gradient}
        />
      </main>
    </>
  );
}
