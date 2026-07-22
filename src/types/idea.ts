export type RatingLevel = "Very Low" | "Low" | "Medium" | "High" | "Very High";

export interface Phase2Architecture {
  diagramSrc: string;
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
  impactStat?: string;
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

export interface ImpactCalcAssumption {
  label: string;
  text: string;
}

export interface ImpactCalcRow {
  ideaId: number;
  rank: number;
  idea: string;
  annualFrequency: number;
  currentHoursPerCycle: number;
  aiAssistedHoursPerCycle: number;
  annualHoursReturned: string;
  assumptions?: ImpactCalcAssumption[];
}

export interface N8nContent {
  screenshotSrc?: string;
  jsonHref?: string;
  summary?: string;
}
