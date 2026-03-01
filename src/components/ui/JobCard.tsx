"use client";

import React from "react";
import { Job } from "@/data/jobs";
import { StatusBadge } from "./StatusBadge";
import { Button } from "./Button";
import { getMatchScoreColor, getMatchScoreBgColor } from "@/lib/matchScore";
import { JobStatus, statusColors, statusOptions } from "@/types/jobStatus";

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  matchScore?: number;
  currentStatus: JobStatus;
  onView: (job: Job) => void;
  onSave: (jobId: string) => void;
  onApply: (url: string) => void;
  onStatusChange: (jobId: string, jobTitle: string, company: string, status: JobStatus) => void;
}

export function JobCard({ job, isSaved, matchScore, currentStatus, onView, onSave, onApply, onStatusChange }: JobCardProps) {
  const formatPostedTime = (days: number) => {
    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
  };

  return (
    <div
      style={{
        backgroundColor: "var(--neutral-100)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        transition: "border-color var(--transition-fast)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h3
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.25rem",
              fontWeight: 600,
              margin: 0,
              marginBottom: "4px",
              color: "var(--foreground)",
            }}
          >
            {job.title}
          </h3>
          <p
            style={{
              fontSize: "1rem",
              fontWeight: 500,
              color: "var(--neutral-600)",
              margin: 0,
            }}
          >
            {job.company}
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {matchScore !== undefined && (
            <span
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                padding: "4px 10px",
                borderRadius: "var(--radius)",
                backgroundColor: getMatchScoreBgColor(matchScore),
                color: getMatchScoreColor(matchScore),
              }}
            >
              {matchScore}% Match
            </span>
          )}
          <StatusBadge label={job.source} status="info" dot={false} />
        </div>
      </div>

      {/* Details */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <span
          style={{
            fontSize: "0.875rem",
            color: "var(--neutral-500)",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {job.location} · {job.mode}
        </span>
        <span
          style={{
            fontSize: "0.875rem",
            color: "var(--neutral-500)",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
          {job.experience} Yrs
        </span>
        <span
          style={{
            fontSize: "0.875rem",
            color: "var(--neutral-500)",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
          {job.salaryRange}
        </span>
      </div>

      {/* Posted Time */}
      <p
        style={{
          fontSize: "0.8125rem",
          color: "var(--neutral-400)",
          margin: 0,
        }}
      >
        Posted {formatPostedTime(job.postedDaysAgo)}
      </p>

      {/* Status Button Group */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
        <span style={{ fontSize: "0.8125rem", color: "var(--neutral-500)", marginRight: "4px" }}>
          Status:
        </span>
        {statusOptions.map((status) => {
          const isActive = currentStatus === status;
          const colors = statusColors[status];
          return (
            <button
              key={status}
              onClick={() => onStatusChange(job.id, job.title, job.company, status)}
              style={{
                fontSize: "0.75rem",
                fontWeight: 500,
                padding: "4px 10px",
                borderRadius: "var(--radius)",
                border: "1px solid",
                borderColor: isActive ? colors.color : "var(--border)",
                backgroundColor: isActive ? colors.bg : "transparent",
                color: isActive ? colors.color : "var(--neutral-500)",
                cursor: "pointer",
                transition: "all var(--transition-fast)",
              }}
            >
              {status}
            </button>
          );
        })}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
        <Button variant="primary" size="sm" onClick={() => onView(job)}>
          View
        </Button>
        <Button
          variant={isSaved ? "primary" : "secondary"}
          size="sm"
          onClick={() => onSave(job.id)}
        >
          {isSaved ? "Saved" : "Save"}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => onApply(job.applyUrl)}>
          Apply
        </Button>
      </div>
    </div>
  );
}
