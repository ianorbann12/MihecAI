import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { ChatContainer } from "@/components/chat/ChatContainer";
import { QuizContainer } from "@/components/quiz/QuizContainer";
import { getSubject } from "@/lib/subjects";
import { getTopic } from "@/lib/curriculum";
import { Grade, SubjectSlug } from "@/types";
import { isValidGrade } from "@/lib/grades";

type ChatMode = "razlaga" | "vaje";

const validModes: ChatMode[] = ["razlaga", "vaje"];

export default async function ModePage({
  params,
}: {
  params: Promise<{ grade: string; subject: string; topic: string; mode: string }>;
}) {
  const {
    grade: gradeStr,
    subject: subjectSlug,
    topic: topicSlug,
    mode,
  } = await params;

  const grade = parseInt(gradeStr, 10);

  if (!isValidGrade(grade)) notFound();
  if (!validModes.includes(mode as ChatMode)) notFound();

  const subjectConfig = getSubject(subjectSlug);
  if (!subjectConfig || !subjectConfig.availableGrades.includes(grade as Grade)) {
    notFound();
  }

  const topic =
    topicSlug === "prosto"
      ? null
      : getTopic(subjectSlug as SubjectSlug, grade as Grade, topicSlug);

  if (topicSlug !== "prosto" && !topic) notFound();

  const modeLabel = mode === "razlaga" ? "Razlaga" : "Vaje";
  const headerTitle = topic
    ? `${topic.name} — ${modeLabel}`
    : `${subjectConfig.name} — ${modeLabel}`;

  return (
    <div className="flex flex-col h-dvh bg-white">
      <Header
        backHref={`/razred/${grade}/predmet/${subjectSlug}/tema/${topicSlug}`}
        title={headerTitle}
        gradeDropdown={{ currentGrade: grade as Grade, subjectSlug }}
      />
      {mode === "vaje" ? (
        <QuizContainer
          subject={subjectSlug as SubjectSlug}
          grade={grade as Grade}
          subjectConfig={subjectConfig}
          topicSlug={topicSlug}
          topicName={topic?.name}
        />
      ) : (
        <ChatContainer
          subject={subjectSlug as SubjectSlug}
          grade={grade as Grade}
          subjectConfig={subjectConfig}
          topicSlug={topicSlug}
          topicName={topic?.name}
          mode={mode as ChatMode}
        />
      )}
    </div>
  );
}
