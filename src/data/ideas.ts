import type { Idea } from "../types/idea";

// Rank order is provisional (matches the Impact Hypothesis Calc cost-savings
// sort) — final stack-rank is still being decided. Reordering is a one-line
// change per idea, nothing else in the app depends on array order.
export const ideas: Idea[] = [
  { id: 10, rank: 1, title: "Quote-to-Cash — Contract Verifier", function: "Legal" },
  {
    id: 5,
    rank: 2,
    title: "Software Capitalization & Expense Tagger",
    function: "Accounting",
    process: "Each month, accountants \"close the books\" and split software engineering costs (salaries, contractor fees, etc.) between capitalization and expense based on the type of work performed. This split is usually painful because accountants have to decipher engineering-speak in Jira tickets or chase down Engineering managers. Jira tickets are written by engineers, for engineers not for accountants.",
    whereAIFits: "AI excels at semantic understanding where traditional code fails to parse technical context or engineering slang. Since Jira, NetSuite, and GitHub all offer robust APIs, this is a great low-hanging-fruit project to eliminate manual data matching and back-and-forth reviews. It also builds an automated, auditable record that speeds up the monthly close.\n\nAn AI agent reads Jira epic descriptions and GitHub pull request (PR) summaries, determines whether the work is new feature development (capitalizable) or maintenance/bug fixes (expense), and applies the correct accounting classification. Using standard engineering run rates, the agent prepares a proposed journal entry (JE) and attaches the supporting documentation to a centralized database. Accounting is then the HITL and reviews and approves (or adjusts) the entry. Upon approval, the agent posts the JE directly to NetSuite via the API. A future enhancement could be to auto-export this audit trail to simplify year-end financial audits.",
    impactHypothesis: "At a SaaS company where roughly 30% of headcount is engineering, this classification directly impacts gross margins. Today, accountants and engineering managers likely lose several hours (or days) every month chasing context and reviewing tickets. Automating this work frees up valuable time during stressful month-end closes and busy development sprints.",
    effort: "Low",
    effortDescription: "A linear, conditional text-classification workflow using standard Jira and GitHub webhooks and APIs. It doesn't require complex multi-agent orchestration or conversational memory, it simply ingests text, evaluates it against defined accounting rules, and routes it to a review queue.",
    risk: "Medium",
    riskDescription: "Misclassifications or hallucinations could lead to GL errors. This is easily mitigated with a Human-in-the-Loop (HITL) checkpoint: the AI never posts directly to the general ledger without human sign-off. Storing full record history in a database ensures complete data traceability and compliance.",
  },
  { id: 2, rank: 3, title: "Narrative Variance Reporting", function: "G&A" },
  { id: 8, rank: 4, title: "GovTech Clearance & I-9 Anomaly Detector", function: "HR" },
  { id: 3, rank: 5, title: "SaaS Token-Burn & Margin Forecaster", function: "G&A" },
];
