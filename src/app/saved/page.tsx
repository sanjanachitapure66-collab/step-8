"use client";

import React, { useState, useMemo } from "react";
import { jobs, Job } from "@/data/jobs";
import { JobCard, JobModal, EmptyState } from "@/components/ui";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { useJobStatus } from "@/hooks/useJobStatus";
import { JobStatus } from "@/types/jobStatus";
import { Toast } from "@/components/ui/Toast";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function SavedPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { savedJobIds, toggleSaveJob, isJobSaved, isLoaded } = useSavedJobs();
  const { getStatus, updateStatus, isLoaded: statusLoaded } = useJobStatus();
  const [toast, setToast] = useState<{ message: string; isVisible: boolean }>({
    message: "",
    isVisible: false,
  });

  const savedJobs = useMemo(() => {
    return jobs.filter((job) => savedJobIds.includes(job.id));
  }, [savedJobIds]);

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

  // Show loading state while checking localStorage
  if (!isLoaded) {
    return (
      <div
        style={{
          minHeight: "calc(100vh - 64px)",
          backgroundColor: "var(--background)",
          padding: "40px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p style={{ color: "var(--neutral-500)" }}>Loading saved jobs...</p>
      </div>
    );
  }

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
            Saved Jobs
          </h1>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--neutral-500)",
              margin: 0,
            }}
          >
            {savedJobs.length} {savedJobs.length === 1 ? "job" : "jobs"} saved
          </p>
        </div>

        {/* Job Grid or Empty State */}
        {savedJobs.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "24px",
            }}
          >
            {savedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={isJobSaved(job.id)}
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
            }}
          >
            <EmptyState
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              }
              title="No saved jobs yet"
              description="Browse jobs on the dashboard and save the ones you're interested in. Your saved jobs will appear here."
              actionLabel="Browse Jobs"
              onAction={() => {}}
            />
            <div style={{ textAlign: "center", marginTop: "24px" }}>
              <Link href="/dashboard" style={{ textDecoration: "none" }}>
                <Button variant="primary">Go to Dashboard</Button>
              </Link>
            </div>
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
