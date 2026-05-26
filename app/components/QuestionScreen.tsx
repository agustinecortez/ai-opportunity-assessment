import { CATEGORIES, SCALE_OPTIONS, type Question } from "@/app/data/questions";

interface Props {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  selectedValue: number | null;
  onAnswer: (value: number) => void;
  onNext: () => void;
  onBack: () => void;
}

// Derive section context from the flat question index
// Questions 0–3 → Section 1, 4–7 → Section 2, 8–11 → Section 3
function getSectionInfo(questionIndex: number) {
  const sectionIndex = Math.floor(questionIndex / 4); // 0 | 1 | 2
  const sectionNumber = sectionIndex + 1;             // 1 | 2 | 3
  const questionInSection = (questionIndex % 4) + 1;  // 1 | 2 | 3 | 4
  const category = CATEGORIES[sectionIndex];
  return { sectionNumber, questionInSection, category };
}

export default function QuestionScreen({
  question,
  questionIndex,
  totalQuestions,
  selectedValue,
  onAnswer,
  onNext,
  onBack,
}: Props) {
  const { sectionNumber, questionInSection, category } =
    getSectionInfo(questionIndex);

  const overallProgress = ((questionIndex + 1) / totalQuestions) * 100;
  const isFirst = questionIndex === 0;
  const isLast = questionIndex === totalQuestions - 1;

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">

      {/* ── Brand bar ──────────────────────────────────────────────────── */}
      <header className="bg-[#0F172A] px-6 py-4 flex items-center justify-between flex-shrink-0">
        <span className="text-[#D97706] text-xs font-semibold tracking-[0.2em] uppercase font-sans">
          AugieAI Execute
        </span>
        <span className="text-slate-500 text-xs font-sans hidden sm:block">
          AI Opportunity Assessment
        </span>
      </header>

      {/* ── Section / progress header ───────────────────────────────────── */}
      <div className="bg-white border-b border-slate-100 px-6 py-4 flex-shrink-0">
        <div className="max-w-2xl mx-auto">
          {/* Three-part label row */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-[10px] font-semibold text-slate-400 tracking-[0.18em] uppercase font-sans mb-0.5">
                Section {sectionNumber} of 3
              </p>
              <p className="text-sm font-bold text-[#D97706] font-sans tracking-wide uppercase">
                {category.formalName}
              </p>
            </div>
            <p className="text-xs text-slate-400 font-sans tabular-nums flex-shrink-0 pt-0.5">
              Question {questionInSection} of 4
            </p>
          </div>

          {/* Overall progress bar */}
          <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D97706] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${overallProgress}%` }}
              role="progressbar"
              aria-valuenow={questionIndex + 1}
              aria-valuemin={1}
              aria-valuemax={totalQuestions}
            />
          </div>
        </div>
      </div>

      {/* ── Question content ────────────────────────────────────────────── */}
      <div className="px-6 pt-8 pb-10">
        <div className="max-w-2xl mx-auto">

          {/* Category internal name — eyebrow above question */}
          <p className="text-xs font-semibold text-[#D97706] tracking-[0.15em] uppercase font-sans mb-3">
            {category.internalName}
          </p>

          {/* Question text */}
          <h2 className="font-serif text-2xl sm:text-3xl text-slate-900 leading-snug mb-8">
            {question.text}
          </h2>

          {/* Scale — stacked on mobile, 5-column grid on sm+ */}
          <div className="flex flex-col sm:grid sm:grid-cols-5 gap-2 mb-8">
            {SCALE_OPTIONS.map((opt) => {
              const isSelected = selectedValue === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => onAnswer(opt.value)}
                  className={[
                    "flex items-center sm:flex-col sm:items-center sm:justify-center",
                    "gap-3 sm:gap-2",
                    "px-4 sm:px-2 py-3 sm:py-5",
                    "rounded-xl border-2",
                    "text-left sm:text-center",
                    "transition-all duration-150",
                    isSelected
                      ? "border-[#D97706] bg-amber-50 shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50",
                  ].join(" ")}
                >
                  {/* Radio dot — mobile only */}
                  <span
                    className={[
                      "sm:hidden flex-shrink-0 w-4 h-4 rounded-full border-2 transition-colors",
                      isSelected
                        ? "border-[#D97706] bg-[#D97706]"
                        : "border-slate-300",
                    ].join(" ")}
                    aria-hidden="true"
                  />
                  <span
                    className={[
                      "text-sm font-semibold font-sans leading-tight",
                      isSelected ? "text-[#D97706]" : "text-slate-700",
                    ].join(" ")}
                  >
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              disabled={isFirst}
              className="flex items-center gap-1.5 text-sm font-semibold font-sans text-slate-400 hover:text-slate-600 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back
            </button>

            <button
              onClick={onNext}
              disabled={selectedValue === null}
              className={[
                "flex items-center gap-2 font-semibold text-sm font-sans px-6 py-3 rounded-lg transition-colors duration-150",
                selectedValue !== null
                  ? "bg-[#0F172A] hover:bg-slate-700 text-white"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed",
              ].join(" ")}
            >
              {isLast ? "View My Results" : "Next Question"}
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}
