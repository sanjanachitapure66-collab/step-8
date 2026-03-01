"use client";

import React from "react";
import { usePreferences } from "@/hooks/usePreferences";
import { useDigest } from "@/hooks/useDigest";
import { useJobStatus } from "@/hooks/useJobStatus";
import { Button } from "@/components/ui/Button";
import { getMatchScoreColor, getMatchScoreBgColor } from "@/lib/matchScore";
import { statusColors } from "@/types/jobStatus";
import Link from "next/link";

export default function DigestPage() {
  const { preferences, hasPreferences, isLoaded: prefsLoaded } = usePreferences();
  const { digest, isLoaded: digestLoaded, isGenerating, generateDigest, hasDigest } = useDigest(
    preferences,
    hasPreferences()
  );
  const { getRecentUpdates, isLoaded: statusLoaded } = useJobStatus();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const copyToClipboard = () => {
    if (!digest) return;

    const lines = [
      `Top 10 Jobs For You — 9AM Digest`,
      `${formatDate(digest.date)}`,
      ``,
      ...digest.jobs.map((job, index) => {
        return `${index + 1}. ${job.title} at ${job.company}
   Location: ${job.location}
   Experience: ${job.experience} Yrs
   Match Score: ${job.matchScore}%
   Apply: ${job.applyUrl}`;
      }),
      ``,
      `This digest was generated based on your preferences.`,
    ];

    navigator.clipboard.writeText(lines.join("\n"));
    alert("Digest copied to clipboard!");
  };

  const createEmailDraft = () => {
    if (!digest) return;

    const subject = encodeURIComponent("My 9AM Job Digest");
    const lines = [
      `Top 10 Jobs For You — 9AM Digest`,
      `${formatDate(digest.date)}`,
      ``,
      ...digest.jobs.map((job, index) => {
        return `${index + 1}. ${job.title} at ${job.company}
Location: ${job.location}
Experience: ${job.experience} Yrs
Match Score: ${job.matchScore}%
Apply: ${job.applyUrl}`;
      }),
      ``,
      `This digest was generated based on your preferences.`,
    ];
    const body = encodeURIComponent(lines.join("\n"));

    window.open(`mailto:?subject=${subject}&body=${body}`, "_blank");
  };

  if (!prefsLoaded || !digestLoaded) {
    return (
      <div
        style={{
          minHeight: "calc(100vh - 64px)",
          backgroundColor: "var(--background)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p style={{ color: "var(--neutral-500)" }}>Loading...</p>
      </div>
    );
  }

  // Blocking state: No preferences set
  if (!hasPreferences()) {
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
        <div
          style={{
            maxWidth: "500px",
            textAlign: "center",
            backgroundColor: "var(--neutral-100)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "48px 32px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              backgroundColor: "var(--neutral-200)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--neutral-500)"
              strokeWidth="2"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.5rem",
              fontWeight: 600,
              margin: "0 0 12px",
              color: "var(--foreground)",
            }}
          >
            Set preferences to generate a personalized digest.
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--neutral-500)",
              margin: "0 0 24px",
            }}
          >
            Configure your role keywords, preferred locations, and skills to get a tailored daily digest.
          </p>
          <Link href="/settings" style={{ textDecoration: "none" }}>
            <Button variant="primary">Go to Settings</Button>
          </Link>
        </div>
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
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        {/* Demo Mode Note */}
        <div
          style={{
            backgroundColor: "var(--neutral-200)",
            borderRadius: "var(--radius)",
            padding: "8px 16px",
            marginBottom: "24px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "0.8125rem",
              color: "var(--neutral-500)",
              margin: 0,
              fontStyle: "italic",
            }}
          >
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
        </div>

        {/* Generate Button */}
        {!hasDigest && (
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <Button
              variant="primary"
              size="lg"
              onClick={generateDigest}
              disabled={isGenerating}
            >
              {isGenerating ? "Generating..." : "Generate Today's 9AM Digest (Simulated)"}
            </Button>
          </div>
        )}

        {/* Digest Content */}
        {digest && (
          <div
            style={{
              backgroundColor: "var(--neutral-100)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              overflow: "hidden",
            }}
          >
            {/* Email Header */}
            <div
              style={{
                backgroundColor: "var(--accent)",
                padding: "32px",
                textAlign: "center",
              }}
            >
              <h1
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.75rem",
                  fontWeight: 600,
                  margin: "0 0 8px",
                  color: "var(--neutral-100)",
                }}
              >
                Top 10 Jobs For You — 9AM Digest
              </h1>
              <p
                style={{
                  fontSize: "1rem",
                  color: "rgba(255,255,255,0.8)",
                  margin: 0,
                }}
              >
                {formatDate(digest.date)}
              </p>
            </div>

            {/* Job List */}
            <div style={{ padding: "32px" }}>
              {digest.jobs.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  {digest.jobs.map((job, index) => (
                    <div
                      key={job.id}
                      style={{
                        padding: "20px",
                        backgroundColor: "var(--background)",
                        borderRadius: "var(--radius)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          marginBottom: "12px",
                        }}
                      >
                        <div>
                          <span
                            style={{
                              fontSize: "0.75rem",
                              color: "var(--neutral-400)",
                              fontWeight: 500,
                            }}
                          >
                            #{index + 1}
                          </span>
                          <h3
                            style={{
                              fontFamily: "var(--font-serif)",
                              fontSize: "1.125rem",
                              fontWeight: 600,
                              margin: "4px 0 2px",
                              color: "var(--foreground)",
                            }}
                          >
                            {job.title}
                          </h3>
                          <p
                            style={{
                              fontSize: "0.9375rem",
                              color: "var(--neutral-600)",
                              margin: 0,
                            }}
                          >
                            {job.company}
                          </p>
                        </div>
                        <span
                          style={{
                            fontSize: "0.8125rem",
                            fontWeight: 600,
                            padding: "4px 10px",
                            borderRadius: "var(--radius)",
                            backgroundColor: getMatchScoreBgColor(job.matchScore),
                            color: getMatchScoreColor(job.matchScore),
                          }}
                        >
                          {job.matchScore}% Match
                        </span>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "16px",
                          marginBottom: "16px",
                          fontSize: "0.875rem",
                          color: "var(--neutral-500)",
                        }}
                      >
                        <span>{job.location}</span>
                        <span>·</span>
                        <span>{job.experience} Yrs</span>
                        <span>·</span>
                        <span>{job.salaryRange}</span>
                      </div>

                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => window.open(job.applyUrl, "_blank", "noopener,noreferrer")}
                      >
                        Apply Now
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "48px 24px" }}>
                  <p
                    style={{
                      fontSize: "1.125rem",
                      color: "var(--foreground)",
                      margin: "0 0 8px",
                      fontWeight: 500,
                    }}
                  >
                    No matching roles today.
                  </p>
                  <p
                    style={{
                      fontSize: "1rem",
                      color: "var(--neutral-500)",
                      margin: 0,
                    }}
                  >
                    Check again tomorrow.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div
              style={{
                padding: "24px 32px",
                backgroundColor: "var(--background)",
                borderTop: "1px solid var(--border)",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--neutral-500)",
                  margin: "0 0 16px",
                }}
              >
                This digest was generated based on your preferences.
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "var(--neutral-400)",
                  margin: 0,
                }}
              >
                Generated at {formatTime(digest.generatedAt)}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {digest && digest.jobs.length > 0 && (
          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              marginTop: "32px",
              flexWrap: "wrap",
            }}
          >
            <Button variant="secondary" onClick={copyToClipboard}>
              Copy Digest to Clipboard
            </Button>
            <Button variant="secondary" onClick={createEmailDraft}>
              Create Email Draft
            </Button>
          </div>
        )}

        {/* Recent Status Updates */}
        {statusLoaded && (
          <div style={{ marginTop: "48px" }}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.25rem",
                fontWeight: 600,
                margin: "0 0 20px",
                color: "var(--foreground)",
                textAlign: "center",
              }}
            >
              Recent Status Updates
            </h2>
            {(() => {
              const recentUpdates = getRecentUpdates(5);
              if (recentUpdates.length === 0) {
                return (
                  <div
                    style={{
                      backgroundColor: "var(--neutral-100)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius)",
                      padding: "24px",
                      textAlign: "center",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.9375rem",
                        color: "var(--neutral-500)",
                        margin: 0,
                      }}
                    >
                      No status updates yet. Update job statuses from the dashboard.
                    </p>
                  </div>
                );
              }
              return (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {recentUpdates.map((update) => {
                    const colors = statusColors[update.status];
                    const updateDate = new Date(update.updatedAt);
                    return (
                      <div
                        key={`${update.jobId}-${update.updatedAt}`}
                        style={{
                          backgroundColor: "var(--neutral-100)",
                          border: "1px solid var(--border)",
                          borderRadius: "var(--radius)",
                          padding: "16px 20px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: "12px",
                        }}
                      >
                        <div>
                          <p
                            style={{
                              fontSize: "0.9375rem",
                              fontWeight: 500,
                              color: "var(--foreground)",
                              margin: "0 0 2px",
                            }}
                          >
                            {update.jobTitle}
                          </p>
                          <p
                            style={{
                              fontSize: "0.8125rem",
                              color: "var(--neutral-500)",
                              margin: 0,
                            }}
                          >
                            {update.company}
                          </p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              padding: "4px 10px",
                              borderRadius: "var(--radius)",
                              backgroundColor: colors.bg,
                              color: colors.color,
                            }}
                          >
                            {update.status}
                          </span>
                          <span
                            style={{
                              fontSize: "0.75rem",
                              color: "var(--neutral-400)",
                            }}
                          >
                            {updateDate.toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
