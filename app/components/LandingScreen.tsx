interface Props {
  onStart: () => void;
}

export default function LandingScreen({ onStart }: Props) {
  return (
    <main className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center px-6 py-16">
      {/* Wordmark + tagline */}
      <div className="mb-10 text-center">
        <p className="text-[#D97706] text-xs font-semibold tracking-[0.25em] uppercase font-sans mb-3">
          AugieAI Execute
        </p>
        <p className="text-slate-400 text-sm font-sans max-w-sm mx-auto leading-relaxed">
          A diagnostic framework for organizations ready to move AI from
          experimentation to execution.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full px-8 sm:px-12 py-12 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl text-slate-900 mb-4 leading-tight">
          AI Opportunity Assessment
        </h1>
        <p className="text-slate-600 text-base font-sans mb-2 leading-relaxed">
          Identify your organization&apos;s biggest AI implementation
          bottleneck.
        </p>
        <p className="text-slate-400 text-sm font-sans mb-10">
          12 questions &middot; approximately 4 minutes
        </p>

        <button
          onClick={onStart}
          className="inline-flex items-center justify-center gap-2 bg-[#D97706] hover:bg-amber-700 active:bg-amber-800 text-white font-semibold text-base font-sans px-8 py-4 rounded-lg transition-colors duration-150 w-full sm:w-auto"
        >
          Start Assessment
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

        <div className="mt-10 pt-8 border-t border-slate-100">
          <p className="text-slate-400 text-xs font-sans">
            No account required. All responses are processed locally in your
            browser.
          </p>
        </div>
      </div>

      <p className="mt-10 text-slate-600 text-xs font-sans">
        &copy; {new Date().getFullYear()} AugieAI Execute. All rights reserved.
      </p>
    </main>
  );
}
