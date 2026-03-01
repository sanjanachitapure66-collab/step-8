export type JobStatus = "Not Applied" | "Applied" | "Rejected" | "Selected";

export interface StatusUpdate {
  jobId: string;
  jobTitle: string;
  company: string;
  status: JobStatus;
  updatedAt: string;
}

export const STATUS_STORAGE_KEY = "jobTrackerStatus";
export const STATUS_UPDATES_KEY = "jobTrackerStatusUpdates";

export const statusColors: Record<JobStatus, { bg: string; color: string }> = {
  "Not Applied": { bg: "var(--neutral-200)", color: "var(--neutral-600)" },
  "Applied": { bg: "rgba(59, 130, 246, 0.15)", color: "#3B82F6" },
  "Rejected": { bg: "var(--accent-light)", color: "var(--accent)" },
  "Selected": { bg: "var(--success-light)", color: "var(--success)" },
};

export const statusOptions: JobStatus[] = ["Not Applied", "Applied", "Rejected", "Selected"];
