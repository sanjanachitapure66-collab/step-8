export interface TestItem {
  id: string;
  label: string;
  tooltip: string;
}

export interface TestChecklist {
  [testId: string]: boolean;
}

export const TEST_STORAGE_KEY = "jobTrackerTestStatus";

export const testItems: TestItem[] = [
  {
    id: "preferences-persist",
    label: "Preferences persist after refresh",
    tooltip: "Set preferences in Settings, refresh page, verify they remain",
  },
  {
    id: "match-score",
    label: "Match score calculates correctly",
    tooltip: "Check that jobs show match scores based on your preferences",
  },
  {
    id: "show-only-matches",
    label: '"Show only matches" toggle works',
    tooltip: "Enable toggle on dashboard, verify only high-match jobs show",
  },
  {
    id: "save-job-persist",
    label: "Save job persists after refresh",
    tooltip: "Save a job, refresh page, verify it remains in Saved Jobs",
  },
  {
    id: "apply-new-tab",
    label: "Apply opens in new tab",
    tooltip: "Click Apply button, verify it opens in new tab",
  },
  {
    id: "status-persist",
    label: "Status update persists after refresh",
    tooltip: "Change job status, refresh page, verify status remains",
  },
  {
    id: "status-filter",
    label: "Status filter works correctly",
    tooltip: "Use status filter on dashboard, verify correct jobs show",
  },
  {
    id: "digest-generates",
    label: "Digest generates top 10 by score",
    tooltip: "Generate digest, verify top 10 jobs by match score appear",
  },
  {
    id: "digest-persist",
    label: "Digest persists for the day",
    tooltip: "Generate digest, refresh page, verify it loads automatically",
  },
  {
    id: "no-console-errors",
    label: "No console errors on main pages",
    tooltip: "Check browser console on all pages for errors",
  },
];

export function getDefaultChecklist(): TestChecklist {
  return testItems.reduce((acc, item) => {
    acc[item.id] = false;
    return acc;
  }, {} as TestChecklist);
}

export function countPassedTests(checklist: TestChecklist): number {
  return Object.values(checklist).filter(Boolean).length;
}

export function allTestsPassed(checklist: TestChecklist): boolean {
  return countPassedTests(checklist) === testItems.length;
}
