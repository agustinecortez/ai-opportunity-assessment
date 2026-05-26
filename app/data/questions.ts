export type CategoryKey = "workflow" | "knowledge" | "output";

export interface Category {
  key: CategoryKey;
  internalName: string;
  formalName: string;
  narrative: string;
}

export interface Question {
  id: number;
  categoryKey: CategoryKey;
  text: string;
}

export const SCALE_OPTIONS = [
  { label: "Never", value: 0 },
  { label: "Rarely", value: 25 },
  { label: "Sometimes", value: 50 },
  { label: "Often", value: 75 },
  { label: "Constantly", value: 100 },
] as const;

export const CATEGORIES: Category[] = [
  {
    key: "workflow",
    internalName: "The Copy-Paste Tax",
    formalName: "Workflow Integration Gap",
    narrative:
      "Your team is using AI tools as destinations rather than engines. Most of the time savings AI should deliver is being consumed by the manual labor of moving information in and out of these tools. The fix isn't more AI — it's integrating the AI you already have into the systems your team already uses.",
  },
  {
    key: "knowledge",
    internalName: "Unstructured Knowledge & Context Silos",
    formalName: "Knowledge & Context Readiness",
    narrative:
      "Your organization's institutional knowledge is trapped in places AI tools cannot access. Every time someone needs to use AI for high-value work, they spend more time gathering context than executing the task. Until your corporate knowledge is structured for AI consumption, your tools will keep producing generic output your team has to rewrite.",
  },
  {
    key: "output",
    internalName: "The Output Quality Loop",
    formalName: "Output Consistency & Governance",
    narrative:
      "Your team is producing AI-assisted work without shared standards, which means quality varies by person rather than by task. Each individual is improvising prompts and format choices. This creates rework, undermines trust in AI output, and makes scaling AI across your organization much harder than it needs to be.",
  },
];

export const QUESTIONS: Question[] = [
  // ── Category 1: The Copy-Paste Tax ──────────────────────────────────────
  {
    id: 0,
    categoryKey: "workflow",
    text: "How often do team members manually copy information out of an AI tool (ChatGPT, Claude, Copilot) and paste it into another system like email, a CRM, or a document?",
  },
  {
    id: 1,
    categoryKey: "workflow",
    text: "How often do team members manually feed the same context — company background, product details, prior decisions — into AI tools because the AI doesn't already have access to it?",
  },
  {
    id: 2,
    categoryKey: "workflow",
    text: "How often does an AI-assisted task require switching between three or more browser tabs or applications to complete?",
  },
  {
    id: 3,
    categoryKey: "workflow",
    text: "How often are routine outputs (status updates, summaries, customer responses) assembled by hand from AI-generated pieces, instead of generated end-to-end automatically?",
  },
  // ── Category 2: Knowledge & Context Silos ────────────────────────────────
  {
    id: 4,
    categoryKey: "knowledge",
    text: "How often do employees have to ask a colleague for information that should already be documented somewhere accessible?",
  },
  {
    id: 5,
    categoryKey: "knowledge",
    text: "How often does onboarding new team members or new projects slow down because critical context lives in someone's inbox or head?",
  },
  {
    id: 6,
    categoryKey: "knowledge",
    text: "How often does your team produce work that duplicates an existing internal document, proposal, or analysis because they didn't know it existed?",
  },
  {
    id: 7,
    categoryKey: "knowledge",
    text: "How often is the reasoning behind a past decision lost — forcing your team to re-investigate or re-debate things that were already resolved?",
  },
  // ── Category 3: The Output Quality Loop ──────────────────────────────────
  {
    id: 8,
    categoryKey: "output",
    text: "How often do AI-generated deliverables require three or more rounds of significant revision before they're usable?",
  },
  {
    id: 9,
    categoryKey: "output",
    text: "How often does AI-generated output break consistency in tone, terminology, or format across client-facing documents?",
  },
  {
    id: 10,
    categoryKey: "output",
    text: "How often does AI-generated work get sent back by leadership or clients because it missed the mark on quality or alignment, not substance?",
  },
  {
    id: 11,
    categoryKey: "output",
    text: "How often is AI used inconsistently across your team — where one person's output looks polished and another's looks improvised, even on the same kind of task?",
  },
];
