"use client";

import { useState, useEffect, useCallback } from "react";
import { JobStatus, StatusUpdate, STATUS_STORAGE_KEY, STATUS_UPDATES_KEY } from "@/types/jobStatus";

export function useJobStatus() {
  const [statuses, setStatuses] = useState<Record<string, JobStatus>>({});
  const [statusUpdates, setStatusUpdates] = useState<StatusUpdate[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedStatuses = localStorage.getItem(STATUS_STORAGE_KEY);
      if (storedStatuses) {
        setStatuses(JSON.parse(storedStatuses));
      }

      const storedUpdates = localStorage.getItem(STATUS_UPDATES_KEY);
      if (storedUpdates) {
        setStatusUpdates(JSON.parse(storedUpdates));
      }
    } catch (error) {
      console.error("Failed to load job statuses:", error);
    }
    setIsLoaded(true);
  }, []);

  // Save statuses to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(statuses));
      } catch (error) {
        console.error("Failed to save job statuses:", error);
      }
    }
  }, [statuses, isLoaded]);

  // Save status updates to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STATUS_UPDATES_KEY, JSON.stringify(statusUpdates));
      } catch (error) {
        console.error("Failed to save status updates:", error);
      }
    }
  }, [statusUpdates, isLoaded]);

  const getStatus = useCallback(
    (jobId: string): JobStatus => {
      return statuses[jobId] || "Not Applied";
    },
    [statuses]
  );

  const updateStatus = useCallback(
    (jobId: string, jobTitle: string, company: string, newStatus: JobStatus) => {
      setStatuses((prev) => ({ ...prev, [jobId]: newStatus }));

      // Add to status updates history
      const update: StatusUpdate = {
        jobId,
        jobTitle,
        company,
        status: newStatus,
        updatedAt: new Date().toISOString(),
      };

      setStatusUpdates((prev) => {
        // Remove any existing update for this job
        const filtered = prev.filter((u) => u.jobId !== jobId);
        // Add new update at the beginning
        return [update, ...filtered].slice(0, 20); // Keep only last 20 updates
      });

      return newStatus;
    },
    []
  );

  const getRecentUpdates = useCallback(
    (limit: number = 10): StatusUpdate[] => {
      return statusUpdates.slice(0, limit);
    },
    [statusUpdates]
  );

  return {
    statuses,
    getStatus,
    updateStatus,
    getRecentUpdates,
    isLoaded,
  };
}
