"use client";

import { useState, useMemo } from "react";
import { CATEGORIES, QUESTIONS, type CategoryKey } from "@/app/data/questions";

interface Props {
  answers: number[];
  onRestart: () => void;
}

// Map a 0–100 score to model-recommended hours lost per worker per week
function hoursLostFromScore(score: number): number {
  if (score <= 20) return 0.5;
  if (score <= 40) return 1.5;
  if (score <= 60) return 3;
  if (score <= 80) return 5;
  return 7;
}

function formatUSD(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

// ── Sub-component: score bar ──────────────────────────────────────────────────

interface ScoreBarProps {
  label: string;
  score: number;
  isHighest: boolean;
}

function ScoreBar({ label, score, isHighest }: ScoreBarProps) {
  const rounded = Math.round(score);
  return (
    <div
      className={[
        "p-5 rounded-xl border-2 transition-colors",
        isHighest
          ? "border-[#D97706] bg-amber-50"
          : "border-slate-100 bg-white",
      ].join(" ")}
    >
      <div className="flex items-center justify-between mb-2 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={[
              "text-sm font-semibold font-sans truncate",
              isHighest ? "text-slate-900" : "text-slate-600",
            ].join(" ")}
          >
            {label}
          </span>
          {isHighest && (
            <span className="flex-shrink-0 text-[10px] font-semibold tracking-wide text-[#D97706] uppercase font-sans bg-amber-100 px-2 py-0.5 rounded-full">
              Primary
            </span>
          )}
        </div>
        <span
          className={[
            "flex-shrink-0 text-sm font-bold font-sans tabular-nums",
            isHighest ? "text-[#D97706]" : "text-slate-400",
          ].join(" ")}
        >
          {rounded} / 100
        </span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={[
            "h-full rounded-full transition-all duration-700 ease-out",
            isHighest ? "bg-[#D97706]" : "bg-slate-300",
          ].join(" ")}
          style={{ width: `${rounded}%` }}
        />
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function ResultsScreen({ answers, onRestart }: Props) {

  // ── Scores (computed once — answers prop is stable) ──────────────────────
  const categoryScores = useMemo<Record<CategoryKey, number>>(() => {
    const sums: Record<CategoryKey, number> = {
      workflow: 0,
      knowledge: 0,
      output: 0,
    };
    const counts: Record<CategoryKey, number> = {
      workflow: 0,
      knowledge: 0,
      output: 0,
    };
    QUESTIONS.forEach((q, i) => {
      sums[q.categoryKey] += answers[i];
      counts[q.categoryKey]++;
    });
    return {
      workflow: sums.workflow / counts.workflow,
      knowledge: sums.knowledge / counts.knowledge,
      output: sums.output / counts.output,
    };
  }, [answers]);

  const highestEntry = useMemo(() => {
    return (Object.entries(categoryScores) as [CategoryKey, number][]).reduce(
      (max, [key, value]) => (value > max.value ? { key, value } : max),
      { key: "workflow" as CategoryKey, value: -Infinity }
    );
  }, [categoryScores]);

  const highestCategory = CATEGORIES.find((c) => c.key === highestEntry.key)!;

  // Model recommendation derived from score — used as slider default and label
  const modelRecommendation = hoursLostFromScore(highestEntry.value);

  const overallScore = Math.round(
    (categoryScores.workflow + categoryScores.knowledge + categoryScores.output) / 3
  );

  // ── User-adjustable inputs ────────────────────────────────────────────────
  // hoursOverride initialises to the model recommendation; user can drag it
  const [hoursOverride, setHoursOverride] = useState<number>(modelRecommendation);
  const [headcount, setHeadcount] = useState<number>(50);
  const [annualCost, setAnnualCost] = useState<number>(120000);

  // ── Live calculation (all three inputs feed into this) ───────────────────
  const annualImpact = hoursOverride * headcount * (annualCost / 2080) * 52;

  // Slider track fill percentage for the inline gradient (Chrome/Safari)
  const sliderFillPct = ((hoursOverride / 8) * 100).toFixed(2);

  // ── Mailto link ───────────────────────────────────────────────────────────
  const mailtoHref = [
    "mailto:agustin.e.cortez@gmail.com",
    "?subject=",
    encodeURIComponent("AugieAI Execute — Diagnostic Call Request"),
    "&body=",
    encodeURIComponent(
      "Hi Agustin — I completed the AI Opportunity Assessment and would like to schedule a 30-minute diagnostic call to discuss the results."
    ),
  ].join("");

  return (
    <main className="min-h-screen bg-slate-50">

      {/* ── Hero header ────────────────────────────────────────────────────── */}
      <header className="bg-[#0F172A] px-6 py-14 text-center">
        <p className="text-[#D97706] text-xs font-semibold tracking-[0.25em] uppercase font-sans mb-5">
          AugieAI Execute
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-white mb-3">
          Assessment Results
        </h1>
        <p className="text-slate-400 text-sm sm:text-base font-sans max-w-md mx-auto mb-7">
          Your organization&apos;s primary AI implementation gap has been
          identified.
        </p>
        <div className="inline-flex items-center gap-3 bg-slate-800 rounded-lg px-5 py-2.5">
          <span className="text-slate-400 text-sm font-sans">Overall Score</span>
          <span className="w-px h-4 bg-slate-700" aria-hidden="true" />
          <span className="text-white font-bold text-lg font-sans tabular-nums">
            {overallScore} / 100
          </span>
        </div>
      </header>

      {/* ── Body ───────────────────────────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-5 sm:px-6 py-10 space-y-8">

        {/* Category breakdown */}
        <section>
          <h2 className="text-xs font-semibold text-slate-400 tracking-[0.15em] uppercase font-sans mb-4">
            Category Breakdown
          </h2>
          <div className="space-y-3">
            {CATEGORIES.map((cat) => (
              <ScoreBar
                key={cat.key}
                label={cat.formalName}
                score={categoryScores[cat.key]}
                isHighest={cat.key === highestEntry.key}
              />
            ))}
          </div>
        </section>

        {/* Primary bottleneck narrative */}
        <section className="bg-white rounded-xl border-2 border-slate-100 p-6">
          <p className="text-xs font-semibold text-slate-400 tracking-[0.15em] uppercase font-sans mb-1">
            What This Means for Your Organization
          </p>
          <h3 className="font-serif text-xl text-slate-900 mb-4">
            {highestCategory.formalName}
          </h3>
          <p className="text-slate-600 text-base font-sans leading-relaxed">
            {highestCategory.narrative}
          </p>
        </section>

        {/* ── Cost of inaction ─────────────────────────────────────────────── */}
        <section className="bg-white rounded-xl border-2 border-slate-100 p-6">
          <p className="text-xs font-semibold text-slate-400 tracking-[0.15em] uppercase font-sans mb-1">
            Estimated Annual Cost of Inaction
          </p>

          {/* Updated explainer — no longer hardcodes the hours figure */}
          <p className="text-slate-400 text-xs font-sans mt-1 mb-6 leading-relaxed">
            Based on your highest-scoring category ({highestCategory.formalName},{" "}
            {Math.round(highestEntry.value)}/100). Adjust the values below to
            model your organization&apos;s specific reality.
          </p>

          {/* ── Input group ─────────────────────────────────────────────── */}
          <div className="space-y-6 mb-6">

            {/* 1 — Hours slider */}
            <div>
              <label
                htmlFor="hours-slider"
                className="block text-xs font-semibold text-slate-500 font-sans mb-1 uppercase tracking-wide"
              >
                Hours lost per worker per week
              </label>
              <p className="text-xs text-slate-400 font-sans italic mb-3 leading-relaxed">
                Model recommendation: {modelRecommendation} hrs (based on your
                score of {Math.round(highestEntry.value)}/100). Adjust to match
                your organization&apos;s experience.
              </p>

              <input
                id="hours-slider"
                type="range"
                min={0}
                max={8}
                step={0.25}
                value={hoursOverride}
                onChange={(e) => setHoursOverride(parseFloat(e.target.value))}
                className="w-full h-1.5 rounded-full"
                style={{
                  background: `linear-gradient(to right, #D97706 0%, #D97706 ${sliderFillPct}%, #e2e8f0 ${sliderFillPct}%, #e2e8f0 100%)`,
                }}
                aria-valuemin={0}
                aria-valuemax={8}
                aria-valuenow={hoursOverride}
              />

              <p className="text-sm font-semibold text-slate-700 font-sans mt-2 tabular-nums">
                Currently:{" "}
                <span className="text-[#D97706]">{hoursOverride}</span>{" "}
                hrs/week
              </p>
            </div>

            {/* 2 & 3 — Headcount + salary (existing, unchanged) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="headcount"
                  className="block text-xs font-semibold text-slate-500 font-sans mb-1.5 uppercase tracking-wide"
                >
                  Knowledge workers on your team
                </label>
                <input
                  id="headcount"
                  type="number"
                  min={1}
                  value={headcount}
                  onChange={(e) =>
                    setHeadcount(Math.max(1, parseInt(e.target.value, 10) || 1))
                  }
                  className="w-full border-2 border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 font-sans text-sm focus:outline-none focus:border-[#D97706] transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="annual-cost"
                  className="block text-xs font-semibold text-slate-500 font-sans mb-1.5 uppercase tracking-wide"
                >
                  Avg. fully-loaded annual cost per worker
                </label>
                <div className="relative">
                  <span
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-sans text-sm select-none"
                    aria-hidden="true"
                  >
                    $
                  </span>
                  <input
                    id="annual-cost"
                    type="number"
                    min={1}
                    value={annualCost}
                    onChange={(e) =>
                      setAnnualCost(
                        Math.max(1, parseInt(e.target.value, 10) || 1)
                      )
                    }
                    className="w-full border-2 border-slate-200 rounded-lg pl-8 pr-4 py-2.5 text-slate-900 font-sans text-sm focus:outline-none focus:border-[#D97706] transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Result tile — hours figure reflects slider */}
          <div className="bg-[#0F172A] rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-slate-400 text-xs font-sans uppercase tracking-wide mb-1">
                Estimated annual productivity loss
              </p>
              <p className="font-serif text-3xl text-white">
                {formatUSD(annualImpact)}
              </p>
            </div>
            <div className="text-slate-400 text-xs font-sans sm:text-right leading-relaxed tabular-nums">
              <p>
                {hoursOverride} hrs &times; {headcount} workers &times; 52 wks
              </p>
              <p>@ {formatUSD(annualCost / 2080)}/hr blended rate</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center pb-8">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 bg-[#D97706] hover:bg-amber-700 active:bg-amber-800 text-white font-semibold text-base font-sans px-8 py-4 rounded-lg transition-colors duration-150 w-full sm:w-auto mb-5"
          >
            Book a 30-Minute Diagnostic Call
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
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </a>

          <div>
            <button
              onClick={onRestart}
              className="text-slate-400 hover:text-slate-600 text-sm font-sans underline underline-offset-4 transition-colors"
            >
              Restart Assessment
            </button>
          </div>
        </section>

      </div>
    </main>
  );
}
