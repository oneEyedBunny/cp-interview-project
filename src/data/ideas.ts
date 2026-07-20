import type { Idea } from "../types/idea";

// Rank order is provisional (matches the Impact Hypothesis Calc cost-savings
// sort) — final stack-rank is still being decided. Reordering is a one-line
// change per idea, nothing else in the app depends on array order.
export const ideas: Idea[] = [
  { id: 10, rank: 1, title: "Quote-to-Cash — Contract Verifier", function: "Legal" },
  { id: 5, rank: 2, title: "Software Capitalization & Expense Tagger", function: "Accounting" },
  { id: 2, rank: 3, title: "Narrative Variance Reporting", function: "FP&A" },
  { id: 8, rank: 4, title: "GovTech Clearance & I-9 Anomaly Detector", function: "HR" },
  { id: 3, rank: 5, title: "SaaS Token-Burn & Margin Forecaster", function: "FP&A" },
];
