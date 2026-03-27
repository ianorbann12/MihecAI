export interface QuizQuestion {
  question: string;
  options: { label: "A" | "B" | "C" | "D"; text: string }[];
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface QuizResult {
  questions: QuizQuestion[];
}
