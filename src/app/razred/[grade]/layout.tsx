import { notFound } from "next/navigation";
import { ReactNode } from "react";

export default async function GradeLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ grade: string }>;
}) {
  const { grade: gradeStr } = await params;
  const grade = parseInt(gradeStr, 10);

  if (isNaN(grade) || grade < 1 || grade > 9) {
    notFound();
  }

  return <>{children}</>;
}
