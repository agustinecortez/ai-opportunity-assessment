# AI Opportunity Assessment

An interactive diagnostic tool that scores organizations across three categories of AI execution failure and calculates an estimated annual productivity loss. Built as the first portfolio artifact under the AugieAI Execute brand.

## Live URL

**[ai-opportunity-assessment-livid.vercel.app](https://ai-opportunity-assessment-livid.vercel.app)**

## What this tool does

The tool runs a twelve-question diagnostic across three bottleneck categories that determine whether an organization is successfully executing on its AI investments. Each section produces an independent 0-100 score, and the highest-scoring category identifies the organization's biggest bottleneck.

The three bottlenecks are:

- **Workflow Integration Gap (The Copy-Paste Tax)** — Employees use AI tools as destinations rather than engines, manually moving data in and out instead of integrating AI into existing corporate systems
- **Knowledge & Context Readiness (Unstructured Knowledge & Context Silos)** — Corporate knowledge is scattered across SharePoint, Drive, Slack, email, and individual heads, so AI tools produce generic output instead of high-value, context-specific work
- **Output Consistency & Governance (The Output Quality Loop)** — Casual prompting produces inconsistent results across a team, creating revision cycles and governance risk

After scoring, the tool translates the highest-scoring category into an estimated annual productivity loss using fully-loaded labor cost math. Inputs are editable so executives can adjust headcount, cost per worker, and hours-lost assumptions to calibrate the model to their organization.

## The foundational statistic

The methodology is anchored on a single data point from McKinsey & Company's "The State of AI in 2025" report: **88% of organizations report using AI in at least one business function, but only 7% report that AI has been fully scaled across their organization.** AugieAI Execute calls this gap "The AI Execution Gap."

## Tech stack

- **Framework:** Next.js with TypeScript
- **Styling:** Tailwind CSS
- **Hosting:** Vercel
- **Development environment:** Claude Code

## Disclosure

The cost-of-inaction model uses a U.S. labor standard of 2,080 working hours per year and a fully-loaded cost convention (typically 1.25-1.4x base salary). The hours-lost assumptions are directional estimates based on workflow friction research in knowledge work. This tool is presented for methodology demonstration purposes and is not investment, legal, or operational advice.

## About the methodology

Built by **AugieAI Execute** — a methodology for closing the gap between enterprise AI experimentation and AI execution. This tool is the diagnostic side of the consulting wedge; it identifies which bottleneck dominates so remediation can be targeted.

Companion portfolio asset: [Disney Segment Forecast Dashboard](https://disney-segment-dashboard.vercel.app)

## Author

**Agustin E. Cortez, MBA**
agustin.e.cortez@gmail.com

Finance & FP&A Leader · AI Implementation Methodology Builder
ex-American Express Global Business Travel · Warner Bros · DIRECTV Latin America · Starwood · Infineon Technologies
