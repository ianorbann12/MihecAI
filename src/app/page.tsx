import { GradeSelector } from "@/components/grade/GradeSelector";
import { Header } from "@/components/layout/Header";
import { Mascot } from "@/components/animations/Mascot";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col items-center px-4 py-8 sm:py-12 sm:justify-center overflow-y-auto">
        <div className="text-center mb-10">
          <div className="mx-auto mb-6">
            <Mascot size="xl" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-3">
            Hej, sem Mihec! 👋
          </h1>
          <p className="text-lg sm:text-xl text-gray-500 max-w-md mx-auto">
            Izberi svoj razred in skupaj se bova učila! 🌟
          </p>
        </div>
        <GradeSelector />
      </main>
    </>
  );
}
