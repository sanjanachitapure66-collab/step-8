"use client";

import React from "react";
import { locations, modes, experiences, sources } from "@/data/jobs";
import { JobStatus, statusOptions } from "@/types/jobStatus";

export interface FilterState {
  keyword: string;
  location: string;
  mode: string;
  experience: string;
  source: string;
  status: JobStatus | "";
  sort: "latest" | "oldest" | "salary-high" | "salary-low" | "match-score";
  showOnlyMatches?: boolean;
}

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  const handleChange = (key: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const selectStyle: React.CSSProperties = {
    padding: "10px 12px",
    fontSize: "0.875rem",
    fontFamily: "var(--font-sans)",
    color: "var(--foreground)",
    backgroundColor: "var(--neutral-100)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    outline: "none",
    cursor: "pointer",
    minWidth: "140px",
  };

  const inputStyle: React.CSSProperties = {
    padding: "10px 12px",
    fontSize: "0.875rem",
    fontFamily: "var(--font-sans)",
    color: "var(--foreground)",
    backgroundColor: "var(--neutral-100)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    outline: "none",
    flex: 1,
    minWidth: "200px",
  };

  return (
    <div
      style={{
        backgroundColor: "var(--neutral-100)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "20px",
        marginBottom: "24px",
      }}
    >
      {/* Search Row */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search by title or company..."
          value={filters.keyword}
          onChange={(e) => handleChange("keyword", e.target.value)}
          style={inputStyle}
        />
        <select
          value={filters.sort}
          onChange={(e) => handleChange("sort", e.target.value)}
          style={selectStyle}
        >
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
          <option value="match-score">Match Score</option>
          <option value="salary-high">Salary: High to Low</option>
          <option value="salary-low">Salary: Low to High</option>
        </select>
      </div>

      {/* Filter Row */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <select
          value={filters.location}
          onChange={(e) => handleChange("location", e.target.value)}
          style={selectStyle}
        >
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          value={filters.mode}
          onChange={(e) => handleChange("mode", e.target.value)}
          style={selectStyle}
        >
          <option value="">All Modes</option>
          {modes.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>

        <select
          value={filters.experience}
          onChange={(e) => handleChange("experience", e.target.value)}
          style={selectStyle}
        >
          <option value="">All Experience</option>
          {experiences.map((exp) => (
            <option key={exp} value={exp}>
              {exp} Yrs
            </option>
          ))}
        </select>

        <select
          value={filters.source}
          onChange={(e) => handleChange("source", e.target.value)}
          style={selectStyle}
        >
          <option value="">All Sources</option>
          {sources.map((src) => (
            <option key={src} value={src}>
              {src}
            </option>
          ))}
        </select>

        <select
          value={filters.status}
          onChange={(e) => handleChange("status", e.target.value as JobStatus | "")}
          style={selectStyle}
        >
          <option value="">All Statuses</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button
          onClick={() =>
            onFilterChange({
              keyword: "",
              location: "",
              mode: "",
              experience: "",
              source: "",
              status: "",
              sort: "latest",
            })
          }
          style={{
            padding: "10px 16px",
            fontSize: "0.875rem",
            fontFamily: "var(--font-sans)",
            color: "var(--neutral-600)",
            backgroundColor: "transparent",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            cursor: "pointer",
            transition: "all var(--transition-fast)",
          }}
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
