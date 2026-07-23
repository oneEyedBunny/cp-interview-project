export type RatingLevel = "Very Low" | "Low" | "Medium" | "High" | "Very High";

export interface LabeledPoint {
  label: string;
  text: string;
}

export interface Phase2Section {
  heading: string;
  items: string[];
}

export interface Phase2Architecture {
  diagramSrc?: string;
  summary?: string;
  sections?: Phase2Section[];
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

export interface ImpactCalcRow {
  ideaId: number;
  rank: number;
  idea: string;
  annualFrequency: number;
  currentHoursPerCycle: number;
  aiAssistedHoursPerCycle: number;
  annualHoursReturned: string;
  assumptions?: LabeledPoint[];
}

export interface N8nContent {
  screenshotSrc?: string;
  jsonHref?: string;
}
