interface Props {
  completedSection: 1 | 2;
  onContinue: () => void;
}

interface TransitionContent {
  completedLabel: string;
  completedHeadline: string;
  nextSectionNumber: number;
  nextSectionName: string;
  preview: string;
  buttonText: string;
}

const CONTENT: Record<1 | 2, TransitionContent> = {
  1: {
    completedLabel: "Section 1 Complete",
    completedHeadline: "Workflow Integration Gap — done.",
    nextSectionNumber: 2,
    nextSectionName: "Knowledge & Context Readiness",
    preview:
      "We'll now evaluate whether your institutional knowledge is structured for AI consumption.",
    buttonText: "Continue to Section 2",
  },
  2: {
    completedLabel: "Section 2 Complete",
    completedHeadline: "Knowledge & Context Readiness — done.",
    nextSectionNumber: 3,
    nextSectionName: "Output Consistency & Governance",
    preview:
      "Final section: how reliably AI-generated work meets your quality standards.",
    buttonText: "Continue to Section 3",
  },
};

export default function TransitionScreen({ completedSection, onContinue }: Props) {
  const t = CONTENT[completedSection];

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top bar */}
      <header className="bg-[#0F172A] px-6 py-4 flex-shrink-0">
        <span className="text-[#D97706] text-xs font-semibold tracking-[0.25em] uppercase font-sans">
          AugieAI Execute
        </span>
      </header>

      {/* Body */}
      <div className="px-6 pt-12 pb-14">
        <div className="max-w-lg mx-auto">
          {/* Completed badge */}
          <p className="text-[#D97706] text-xs font-semibold tracking-[0.2em] uppercase font-sans mb-3">
            {t.completedLabel}
          </p>

          {/* Completed section name */}
          <h2 className="font-serif text-2xl sm:text-3xl text-slate-900 mb-8">
            {t.completedHeadline}
          </h2>

          {/* Divider */}
          <div className="border-t-2 border-slate-100 mb-8" />

          {/* Next section */}
          <p className="text-xs font-semibold text-slate-400 tracking-[0.15em] uppercase font-sans mb-2">
            Next up &mdash; Section {t.nextSectionNumber} of 3
          </p>
          <h3 className="font-serif text-xl text-slate-900 mb-3">
            {t.nextSectionName}
          </h3>
          <p className="text-slate-500 text-base font-sans leading-relaxed mb-10">
            {t.preview}
          </p>

          {/* CTA */}
          <button
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2 bg-[#D97706] hover:bg-amber-700 active:bg-amber-800 text-white font-semibold text-base font-sans px-8 py-4 rounded-lg transition-colors duration-150 w-full sm:w-auto"
          >
            {t.buttonText}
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
