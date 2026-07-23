import type { ImpactCalcRow } from "../types/idea";

export const impactCalcRows: ImpactCalcRow[] = [
  {
    ideaId: 10,
    rank: 1,
    idea: "Quote-to-Cash Contract Verifier (Legal)",
    annualFrequency: 104,
    currentHoursPerCycle: 4,
    aiAssistedHoursPerCycle: 0.5,
    annualHoursReturned: "~364",
    assumptions: [
      {
        label: "Frequency (104/yr)",
        text: "Assumes roughly two formal contract executions per week, inferred from revenue scale (Global assumption). Cooperative-purchasing deals that skip formal proposal review would lower this; the ranking holds even at half the volume.",
      },
      {
        label: "Current hours (4/cycle)",
        text: "Estimate for legal counsel manually cross-referencing a lengthy proposal against a draft contract, checking commitments, SLAs, and technical specs line by line.",
      },
      {
        label: "AI-assisted hours (0.5/cycle)",
        text: "Counsel reviews the agent's flagged mismatches and proposed resolutions rather than reading both documents end to end. Kept conservative; a lawyer should stay skeptical of automated flags, and review rather than auto accept.",
      },
    ],
  },
  {
    ideaId: 5,
    rank: 2,
    idea: "Software Capitalization & Expense (Accounting)",
    annualFrequency: 12,
    currentHoursPerCycle: 21,
    aiAssistedHoursPerCycle: 2,
    annualHoursReturned: "~228",
    assumptions: [
      {
        label: "Frequency (12/yr)",
        text: "Monthly close cycles.",
      },
      {
        label: "Current hours (21/cycle)",
        text: "Combined estimate across accounting (interpreting Jira tickets and PR descriptions, preparing the split) and engineering managers (fielding questions each close). Global assumption around engineering headcount.",
      },
      {
        label: "AI-assisted hours (2/cycle)",
        text: "Accounting reviews the agent's proposed split and journal entry details, adjusts exceptions, and approves. Review time stays material because these entries feed gross margin.",
      },
    ],
  },
  {
    ideaId: 2,
    rank: 3,
    idea: "Financial Narrative Variance Reporting (FP&A)",
    annualFrequency: 12,
    currentHoursPerCycle: 16,
    aiAssistedHoursPerCycle: 2,
    annualHoursReturned: "~168",
    assumptions: [
      {
        label: "Frequency (12/yr)",
        text: "Monthly close cycles; scope is V1's two focus areas (R&D and COGS).",
      },
      {
        label: "Current hours (16/cycle)",
        text: "Estimate for analysts investigating flagged variances: tracing spend to Jira epics, AWS billing, and deployment activity, and waiting on engineering leads for context during the close window.",
      },
      {
        label: "AI-assisted hours (2/cycle)",
        text: "Analysts validate a staged narrative with sources attached instead of assembling one from scratch. Judgment and sign-off remain manual by design.",
      },
    ],
  },
  {
    ideaId: 8,
    rank: 4,
    idea: "GovTech Clearance Guard Dog (HR)",
    annualFrequency: 168,
    currentHoursPerCycle: 1,
    aiAssistedHoursPerCycle: 0.1,
    annualHoursReturned: "~151",
    assumptions: [
      {
        label: "Frequency (168/yr)",
        text: "Assumed volume of compliance document events (new-hire verifications plus periodic renewals for staff on FedRAMP/StateRAMP-scoped work), inferred from estimated headcount and engineering mix.",
      },
      {
        label: "Current hours (1/cycle)",
        text: "Manually opening each PDF, checking names, dates, and expirations against a checklist, and chasing corrections by email.",
      },
      {
        label: "AI-assisted hours (0.1/cycle)",
        text: "HR reviews a dashboard of extracted fields and flagged anomalies; follow-up emails are drafted automatically. Sign-off stays human given the High risk rating.",
      },
    ],
  },
  {
    ideaId: 3,
    rank: 5,
    idea: "Token-Burn Operational Forecaster (FP&A)",
    annualFrequency: 12,
    currentHoursPerCycle: 10,
    aiAssistedHoursPerCycle: 1,
    annualHoursReturned: "~108",
    assumptions: [
      {
        label: "Frequency (12/yr)",
        text: "Monthly forecast/budget review cycles.",
      },
      {
        label: "Current hours (10/cycle)",
        text: "Estimate of reactive investigation that likely exists today: digging into provider dashboards after a surge, pinging engineering for explanations, writing up variance context. Basis: industry data shows AI costs spike 50%+ in roughly one of four months for heavy spenders (Ramp, via Suplari 2026), 79% of enterprises hit AI cost overruns in the past year (DoiT/Sapio, 2026), and 80–85% miss AI infrastructure forecasts by more than 25% (Mavvrik & BenchmarkIT, 2025). The hours figure is my estimate of that recurring work at their scale.",
      },
      {
        label: "AI-assisted hours (1/cycle)",
        text: "Analysts review a staged forecast draft and apply top-down adjustments. Note: the forecasting capability itself is net-new, so this row deliberately counts only the reactive work being replaced; the forward-looking value isn't in the hours.",
      },
    ],
  },
];

export const globalAssumptions: string[] = [
  "CivicPlus scale: ~$100M-$150M annual revenue and ~1,000 employees", 
  "Largest employee groups: Finance & Operations (~46.5%), Engineering (~29.3%), Sales & Marketing (~24.2%).",
  "Growth: 25–30% year-over-year revenue growth, per the hiring team. Frequencies (contract volume, document checks) are assumed to scale with it; hours returned in future years would exceed the above figures due to growth.",
  "Close cadence: 12 monthly close cycles per year; forecasts revised monthly.",
   "Assuming you use Enterprise systems like NetSuite, Salesforce, ADP, DocuSign, etc",
  "Estimates from public sources: Revelio Labs, PitchBook, Latka."
];
