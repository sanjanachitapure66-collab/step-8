"use client";

import { useState, useEffect, useCallback } from "react";
import {
  TestChecklist,
  TEST_STORAGE_KEY,
  getDefaultChecklist,
  countPassedTests,
  allTestsPassed,
} from "@/types/testChecklist";

export function useTestChecklist() {
  const [checklist, setChecklist] = useState<TestChecklist>(getDefaultChecklist());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(TEST_STORAGE_KEY);
      if (stored) {
        setChecklist(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load test checklist:", error);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever checklist changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(TEST_STORAGE_KEY, JSON.stringify(checklist));
      } catch (error) {
        console.error("Failed to save test checklist:", error);
      }
    }
  }, [checklist, isLoaded]);

  const toggleTest = useCallback((testId: string) => {
    setChecklist((prev) => ({
      ...prev,
      [testId]: !prev[testId],
    }));
  }, []);

  const resetChecklist = useCallback(() => {
    const defaultChecklist = getDefaultChecklist();
    setChecklist(defaultChecklist);
    try {
      localStorage.setItem(TEST_STORAGE_KEY, JSON.stringify(defaultChecklist));
    } catch (error) {
      console.error("Failed to reset test checklist:", error);
    }
  }, []);

  const passedCount = countPassedTests(checklist);
  const allPassed = allTestsPassed(checklist);

  return {
    checklist,
    isLoaded,
    passedCount,
    totalCount: Object.keys(getDefaultChecklist()).length,
    allPassed,
    toggleTest,
    resetChecklist,
  };
}
