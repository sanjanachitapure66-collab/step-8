"use client";

import React from "react";
import { usePreferences } from "@/hooks/usePreferences";
import { locations, modes, experiences } from "@/data/jobs";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const { preferences, updatePreferences, resetPreferences, isLoaded } = usePreferences();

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
        <p style={{ color: "var(--neutral-500)" }}>Loading preferences...</p>
      </div>
    );
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    fontSize: "1rem",
    fontFamily: "var(--font-sans)",
    color: "var(--foreground)",
    backgroundColor: "var(--neutral-100)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    outline: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.875rem",
    fontWeight: 500,
    color: "var(--neutral-600)",
    marginBottom: "8px",
  };

  const sectionStyle: React.CSSProperties = {
    marginBottom: "24px",
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "var(--background)",
        padding: "40px 24px",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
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
            Settings
          </h1>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--neutral-500)",
              margin: 0,
            }}
          >
            Configure your job preferences for intelligent matching
          </p>
        </div>

        {/* Form */}
        <div
          style={{
            backgroundColor: "var(--neutral-100)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "32px",
          }}
        >
          {/* Role Keywords */}
          <div style={sectionStyle}>
            <label style={labelStyle}>Role Keywords (comma-separated)</label>
            <input
              type="text"
              placeholder="e.g., SDE, Frontend, Python, Java"
              value={preferences.roleKeywords}
              onChange={(e) => updatePreferences({ roleKeywords: e.target.value })}
              style={inputStyle}
            />
            <p style={{ fontSize: "0.8125rem", color: "var(--neutral-400)", margin: "4px 0 0" }}>
              Enter keywords like: SDE, Frontend, Backend, Python, Java, React
            </p>
          </div>

          {/* Preferred Locations */}
          <div style={sectionStyle}>
            <label style={labelStyle}>Preferred Locations</label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                gap: "8px",
                padding: "12px",
                backgroundColor: "var(--background)",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
              }}
            >
              {locations.map((location) => (
                <label
                  key={location}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    padding: "4px",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={preferences.preferredLocations.includes(location)}
                    onChange={(e) => {
                      const newLocations = e.target.checked
                        ? [...preferences.preferredLocations, location]
                        : preferences.preferredLocations.filter((l) => l !== location);
                      updatePreferences({ preferredLocations: newLocations });
                    }}
                  />
                  {location}
                </label>
              ))}
            </div>
          </div>

          {/* Preferred Mode */}
          <div style={sectionStyle}>
            <label style={labelStyle}>Preferred Work Mode</label>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {modes.map((mode) => (
                <label
                  key={mode}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    padding: "8px 12px",
                    backgroundColor: preferences.preferredMode.includes(mode)
                      ? "var(--accent-light)"
                      : "var(--background)",
                    borderRadius: "var(--radius)",
                    border: `1px solid ${
                      preferences.preferredMode.includes(mode) ? "var(--accent)" : "var(--border)"
                    }`,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={preferences.preferredMode.includes(mode)}
                    onChange={(e) => {
                      const newModes = e.target.checked
                        ? [...preferences.preferredMode, mode]
                        : preferences.preferredMode.filter((m) => m !== mode);
                      updatePreferences({ preferredMode: newModes });
                    }}
                  />
                  {mode}
                </label>
              ))}
            </div>
          </div>

          {/* Experience Level */}
          <div style={sectionStyle}>
            <label style={labelStyle}>Experience Level</label>
            <select
              value={preferences.experienceLevel}
              onChange={(e) => updatePreferences({ experienceLevel: e.target.value })}
              style={inputStyle}
            >
              <option value="">Any Experience</option>
              {experiences.map((exp) => (
                <option key={exp} value={exp}>
                  {exp} Years
                </option>
              ))}
            </select>
          </div>

          {/* Skills */}
          <div style={sectionStyle}>
            <label style={labelStyle}>Your Skills (comma-separated)</label>
            <input
              type="text"
              placeholder="e.g., React, Node.js, Python, SQL"
              value={preferences.skills}
              onChange={(e) => updatePreferences({ skills: e.target.value })}
              style={inputStyle}
            />
            <p style={{ fontSize: "0.8125rem", color: "var(--neutral-400)", margin: "4px 0 0" }}>
              Enter your skills to match with job requirements
            </p>
          </div>

          {/* Min Match Score */}
          <div style={sectionStyle}>
            <label style={labelStyle}>
              Minimum Match Score: {preferences.minMatchScore}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.minMatchScore}
              onChange={(e) =>
                updatePreferences({ minMatchScore: parseInt(e.target.value) })
              }
              style={{ width: "100%" }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.75rem",
                color: "var(--neutral-400)",
                marginTop: "4px",
              }}
            >
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
            <p style={{ fontSize: "0.8125rem", color: "var(--neutral-400)", margin: "8px 0 0" }}>
              Jobs below this score will be filtered when "Show only matches" is enabled
            </p>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: "16px", marginTop: "32px" }}>
            <Button variant="primary" size="md">
              Save Preferences
            </Button>
            <Button variant="secondary" size="md" onClick={resetPreferences}>
              Reset to Default
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
