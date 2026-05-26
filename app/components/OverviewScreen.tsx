import { CATEGORIES } from "@/app/data/questions";

interface Props {
  onBegin: () => void;
}

const SECTION_SUBTITLES: Record<string, string> = {
  workflow: "How AI tools integrate (or don't) with your existing systems.",
  knowledge:
    "Whether your institutional knowledge is structured for AI consumption.",
  output: "How reliably AI-generated work meets your quality standards.",
};

export default function OverviewScreen({ onBegin }: Props) {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top bar */}
      <header className="bg-[#0F172A] px-6 py-4 flex-shrink-0">
        <span className="text-[#D97706] text-xs font-semibold tracking-[0.25em] uppercase font-sans">
          AugieAI Execute
        </span>
      </header>

      {/* Body */}
      <div className="px-6 pt-10 pb-14">
        <div className="max-w-xl mx-auto">
          {/* Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl text-slate-900 mb-3">
            Your Assessment Journey
          </h1>
          <p className="text-slate-500 text-base font-sans mb-10 leading-relaxed">
            This diagnostic evaluates three dimensions of AI execution
            readiness. You&apos;ll move through all three sections in sequence.
          </p>

          {/* Section cards */}
          <div className="space-y-3 mb-10">
            {CATEGORIES.map((cat, i) => (
              <div
                key={cat.key}
                className="flex items-start gap-5 bg-white rounded-xl border-2 border-slate-100 px-6 py-5"
              >
                {/* Number badge */}
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-amber-50 border-2 border-[#D97706] flex items-center justify-center mt-0.5">
                  <span className="text-[#D97706] text-sm font-bold font-sans leading-none">
                    {i + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="font-serif text-lg text-slate-900 leading-snug">
                      {cat.formalName}
                    </h3>
                    <span className="flex-shrink-0 text-xs text-slate-400 font-sans pt-0.5">
                      4 questions
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm font-sans leading-relaxed">
                    {SECTION_SUBTITLES[cat.key]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={onBegin}
            className="inline-flex items-center justify-center gap-2 bg-[#D97706] hover:bg-amber-700 active:bg-amber-800 text-white font-semibold text-base font-sans px-8 py-4 rounded-lg transition-colors duration-150 w-full sm:w-auto"
          >
            Begin Section 1
            <svg
              className="w-4 h-4 flex-shrink-0"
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
    </main>
  );
}
