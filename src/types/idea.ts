export type RatingLevel = "Very Low" | "Low" | "Medium" | "High" | "Very High";

export interface Phase2Architecture {
  mermaid: string;
  llmTier: string;
  orchestrationApproach: string;
  humanReview: string;
  successMetric: string;
  assumptions: string[];
}

export interface Idea {
  id: number;
  rank: number;
  title: string;
  function: string;
  process?: string;
  whereAIFits?: string;
  impactStats?: [string, string];
  impactHypothesis?: string;
  effort?: RatingLevel;
  effortDescription?: string;
  risk?: RatingLevel;
  riskDescription?: string;
  phase2?: Phase2Architecture;
}

export interface RatingCriteriaRow {
  rating: RatingLevel;
  definition: string;
  detail: string;
}

export interface ImpactCalcRow {
  idea: string;
  primaryBeneficiary: string;
  secondaryBeneficiary: string;
  annualFrequency: number;
  currentHours: number;
  estimatedAiHours: number;
  hoursSaved: number;
  totalAnnualHoursSaved: number;
  deptRunRate: number;
  costSavings: number;
  strategicValue: string;
}

export interface N8nContent {
  screenshotSrc?: string;
  jsonHref?: string;
  summary?: string;
}
