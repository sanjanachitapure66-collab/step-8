"use client";

import { useState, useEffect, useCallback } from "react";
import { DailyDigest, DigestJob, getDigestStorageKey, getTodayDateString } from "@/types/digest";
import { jobs, Job } from "@/data/jobs";
import { UserPreferences } from "@/types/preferences";
import { calculateMatchScore } from "@/lib/matchScore";

export function useDigest(preferences: UserPreferences, hasPreferences: boolean) {
  const [digest, setDigest] = useState<DailyDigest | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const today = getTodayDateString();

  // Load existing digest on mount
  useEffect(() => {
    try {
      const storageKey = getDigestStorageKey(today);
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        setDigest(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load digest:", error);
    }
    setIsLoaded(true);
  }, [today]);

  const generateDigest = useCallback(() => {
    if (!hasPreferences) return;

    setIsGenerating(true);

    // Simulate processing delay
    setTimeout(() => {
      // Calculate match scores for all jobs
      const jobsWithScores: DigestJob[] = jobs.map((job) => {
        const matchResult = calculateMatchScore(job, preferences);
        return { ...job, matchScore: matchResult.score };
      });

      // Sort by: 1) matchScore descending, 2) postedDaysAgo ascending
      const sortedJobs = jobsWithScores.sort((a, b) => {
        if (b.matchScore !== a.matchScore) {
          return b.matchScore - a.matchScore;
        }
        return a.postedDaysAgo - b.postedDaysAgo;
      });

      // Take top 10
      const topJobs = sortedJobs.slice(0, 10);

      const newDigest: DailyDigest = {
        date: today,
        generatedAt: new Date().toISOString(),
        jobs: topJobs,
      };

      // Save to localStorage
      try {
        const storageKey = getDigestStorageKey(today);
        localStorage.setItem(storageKey, JSON.stringify(newDigest));
      } catch (error) {
        console.error("Failed to save digest:", error);
      }

      setDigest(newDigest);
      setIsGenerating(false);
    }, 500);
  }, [preferences, hasPreferences, today]);

  const clearDigest = useCallback(() => {
    try {
      const storageKey = getDigestStorageKey(today);
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.error("Failed to clear digest:", error);
    }
    setDigest(null);
  }, [today]);

  return {
    digest,
    isLoaded,
    isGenerating,
    generateDigest,
    clearDigest,
    hasDigest: !!digest,
  };
}
