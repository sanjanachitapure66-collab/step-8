"use client";

import React, { useState, useMemo } from "react";
import { jobs, Job } from "@/data/jobs";
import { JobCard, JobModal, FilterBar, FilterState, EmptyState } from "@/components/ui";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { usePreferences } from "@/hooks/usePreferences";
import { useJobStatus } from "@/hooks/useJobStatus";
import { calculateMatchScore } from "@/lib/matchScore";
import { JobStatus } from "@/types/jobStatus";
import { Toast } from "@/components/ui/Toast";
import Link from "next/link";

export default function DashboardPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { savedJobIds, toggleSaveJob, isJobSaved } = useSavedJobs();
  const { preferences, hasPreferences, isLoaded: prefsLoaded } = usePreferences();
  const { getStatus, updateStatus, isLoaded: statusLoaded } = useJobStatus();
  const [toast, setToast] = useState<{ message: string; isVisible: boolean }>({
    message: "",
    isVisible: false,
  });

  const [filters, setFilters] = useState<FilterState>({
    keyword: "",
    location: "",
    mode: "",
    experience: "",
    source: "",
    status: "",
    sort: "latest",
    showOnlyMatches: false,
  });

  // Calculate match scores for all jobs
  const jobsWithScores = useMemo(() => {
    return jobs.map((job) => {
      const matchResult = calculateMatchScore(job, preferences);
      return { ...job, matchScore: matchResult.score };
    });
  }, [preferences]);

  const filteredJobs = useMemo(() => {
    let result = [...jobsWithScores];

    // Keyword filter
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(keyword) ||
          job.company.toLowerCase().includes(keyword)
      );
    }

    // Location filter
    if (filters.location) {
      result = result.filter((job) => job.location === filters.location);
    }

    // Mode filter
    if (filters.mode) {
      result = result.filter((job) => job.mode === filters.mode);
    }

    // Experience filter
    if (filters.experience) {
      result = result.filter((job) => job.experience === filters.experience);
    }

    // Source filter
    if (filters.source) {
      result = result.filter((job) => job.source === filters.source);
    }

    // Status filter
    if (filters.status) {
      result = result.filter((job) => getStatus(job.id) === filters.status);
    }

    // Show only matches above threshold
    if (filters.showOnlyMatches && hasPreferences()) {
      result = result.filter((job) => (job.matchScore || 0) >= preferences.minMatchScore);
    }

    // Sorting
    result.sort((a, b) => {
      switch (filters.sort) {
        case "latest":
          return a.postedDaysAgo - b.postedDaysAgo;
        case "oldest":
          return b.postedDaysAgo - a.postedDaysAgo;
        case "match-score":
          return (b.matchScore || 0) - (a.matchScore || 0);
        case "salary-high":
          const getSalaryValue = (salary: string) => {
            const match = salary.match(/(\d+)/);
            return match ? parseInt(match[1]) : 0;
          };
          return getSalaryValue(b.salaryRange) - getSalaryValue(a.salaryRange);
        case "salary-low":
          const getSalaryValueLow = (salary: string) => {
            const match = salary.match(/(\d+)/);
            return match ? parseInt(match[1]) : 0;
          };
          return getSalaryValueLow(a.salaryRange) - getSalaryValueLow(b.salaryRange);
        default:
          return 0;
      }
    });

    return result;
  }, [filters, jobsWithScores, preferences, hasPreferences, getStatus]);

  const handleView = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleSave = (jobId: string) => {
    toggleSaveJob(jobId);
  };

  const handleApply = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
  };

  const handleStatusChange = (jobId: string, jobTitle: string, company: string, newStatus: JobStatus) => {
    updateStatus(jobId, jobTitle, company, newStatus);
    setToast({
      message: `Status updated: ${newStatus}`,
      isVisible: true,
    });
  };

  const handleCloseToast = () => {
    setToast({ message: "", isVisible: false });
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "var(--background)",
        padding: "40px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "2rem",
              fontWeight: 600,
              margin: 0,
              marginBottom: "8px",
              color: "var(--foreground)",
            }}
          >
            Dashboard
          </h1>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--neutral-500)",
              margin: 0,
            }}
          >
            Browse {filteredJobs.length} job opportunities
          </p>
        </div>

        {/* Preferences Banner */}
        {prefsLoaded && !hasPreferences() && (
          <div
            style={{
              backgroundColor: "var(--accent-light)",
              border: "1px solid var(--accent)",
              borderRadius: "var(--radius)",
              padding: "16px 20px",
              marginBottom: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <p
              style={{
                fontSize: "0.9375rem",
                color: "var(--accent)",
                margin: 0,
                fontWeight: 500,
              }}
            >
              Set your preferences to activate intelligent matching.
            </p>
            <Link
              href="/settings"
              style={{
                fontSize: "0.875rem",
                color: "var(--accent)",
                fontWeight: 600,
                textDecoration: "underline",
              }}
            >
              Go to Settings →
            </Link>
          </div>
        )}

        {/* Filter Bar */}
        <FilterBar filters={filters} onFilterChange={setFilters} />

        {/* Show Only Matches Toggle */}
        {hasPreferences() && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "24px",
              padding: "12px 16px",
              backgroundColor: "var(--neutral-100)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                cursor: "pointer",
                fontSize: "0.9375rem",
                color: "var(--foreground)",
              }}
            >
              <input
                type="checkbox"
                checked={filters.showOnlyMatches}
                onChange={(e) =>
                  setFilters({ ...filters, showOnlyMatches: e.target.checked })
                }
                style={{ cursor: "pointer" }}
              />
              Show only jobs above my threshold ({preferences.minMatchScore}%)
            </label>
          </div>
        )}

        {/* Job Grid */}
        {filteredJobs.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "24px",
            }}
          >
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={isJobSaved(job.id)}
                matchScore={job.matchScore}
                currentStatus={getStatus(job.id)}
                onView={handleView}
                onSave={handleSave}
                onApply={handleApply}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              backgroundColor: "var(--neutral-100)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "64px 24px",
              textAlign: "center",
            }}
          >
            {filters.showOnlyMatches ? (
              <>
                <p
                  style={{
                    fontSize: "1.125rem",
                    color: "var(--foreground)",
                    margin: "0 0 8px",
                    fontWeight: 500,
                  }}
                >
                  No roles match your criteria.
                </p>
                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--neutral-500)",
                    margin: 0,
                  }}
                >
                  Adjust filters or lower threshold.
                </p>
              </>
            ) : (
              <p
                style={{
                  fontSize: "1.125rem",
                  color: "var(--neutral-500)",
                  margin: 0,
                }}
              >
                No jobs match your search.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Job Modal */}
      <JobModal
        job={selectedJob}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onApply={handleApply}
      />

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={handleCloseToast}
        duration={3000}
      />
    </div>
  );
}
