import { Header } from "@/components/layout/Header";
import { SubjectGrid } from "@/components/subject/SubjectGrid";
import { Grade } from "@/types";

export default async function SubjectSelectionPage({
  params,
}: {
  params: Promise<{ grade: string }>;
}) {
  const { grade: gradeStr } = await params;
  const grade = parseInt(gradeStr, 10) as Grade;

  return (
    <>
      <Header
        backHref="/"
        title={`${grade}. razred`}
        gradeDropdown={{ currentGrade: grade }}
      />
      <main className="flex-1 px-4 py-6 sm:py-10 overflow-y-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-3">
            Kaj se bova učila? 🎒
          </h1>
          <p className="text-gray-500 text-lg">
            Izberi predmet in začniva! 🚀
          </p>
        </div>
        <SubjectGrid grade={grade} />
      </main>
    </>
  );
}
