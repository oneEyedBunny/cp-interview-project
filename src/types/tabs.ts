export const TAB_IDS = ["phase-1", "phase-2", "phase-3", "evaluation-metrics"] as const;

export type TabId = (typeof TAB_IDS)[number];

export const TAB_LABELS: Record<TabId, string> = {
  "phase-1": "Phase 1: Ranked Ideas",
  "phase-2": "Phase 2: Architecture",
  "phase-3": "Phase 3: n8n Integration",
  "evaluation-metrics": "Evaluation Metrics",
};
