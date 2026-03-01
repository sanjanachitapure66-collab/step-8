import { Job } from "@/data/jobs";

export interface DigestJob extends Job {
  matchScore: number;
}

export interface DailyDigest {
  date: string;
  generatedAt: string;
  jobs: DigestJob[];
}

export function getDigestStorageKey(date: string): string {
  return `jobTrackerDigest_${date}`;
}

export function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}
