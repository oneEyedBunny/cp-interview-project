import type { RatingCriteriaRow } from "../types/idea";

export const effortCriteria: RatingCriteriaRow[] = [
  {
    rating: "Low",
    definition: "Simple GenAI text task using a single LLM API, or a linear agent workflow with structured data and RAG with simple vector chunking. No complex data pipelines needed.",
    detail: "1–2 Sprints (2–4 Weeks)",
  },
  {
    rating: "Medium",
    definition: "Multi-source, conditional AI flows; requires basic data pipelines, schema alignment, and PII/masking.",
    detail: "2–6 Sprints (4–12 Weeks)",
  },
  {
    rating: "High",
    definition: "Multi-agent orchestration frameworks with state memory, model fine-tuning, or end-to-end multi-system automation.",
    detail: "6+ Sprints (12+ Weeks)",
  },
];

export const riskCriteria: RatingCriteriaRow[] = [
  {
    rating: "Low",
    definition: "Public or standard internal operations data. No PII, PHI, or core financial ledgers.",
    detail: "Internal productivity or triage tools. Minimal impact if the AI gets it wrong; errors are easily caught by the end-user.",
  },
  {
    rating: "Medium",
    definition: "Confidential internal data (e.g., Salesforce pipelines, Jira roadmaps, or draft financial entries).",
    detail: "Potential budget tracking or audit impacts. Managed by keeping a Human-in-the-Loop checkpoint before any data is utilized or entered into downstream systems of record.",
  },
  {
    rating: "High",
    definition: "Regulated data profiles (PII, PHI, strict legal SLAs) or unreviewed AI writes to critical systems of record (NetSuite, payroll). Has FedRAMP/StateRAMP touchpoints.",
    detail: "High compliance exposure or audit failures. Data requires masking, strict access controls, and heightened governance regardless of review checkpoints.",
  },
];
