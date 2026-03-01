"use client";

import React, { useState } from "react";
import { useTestChecklist } from "@/hooks/useTestChecklist";
import { testItems } from "@/types/testChecklist";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function TestChecklistPage() {
  const { checklist, isLoaded, passedCount, totalCount, allPassed, toggleTest, resetChecklist } =
    useTestChecklist();
  const [hoveredTooltip, setHoveredTooltip] = useState<string | null>(null);

  if (!isLoaded) {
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

  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "var(--background)",
        padding: "40px 24px",
      }}
    >
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px", textAlign: "center" }}>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "2rem",
              fontWeight: 600,
              margin: "0 0 8px",
              color: "var(--foreground)",
            }}
          >
            Test Checklist
          </h1>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--neutral-500)",
              margin: 0,
            }}
          >
            Verify all features before shipping
          </p>
        </div>

        {/* Test Result Summary */}
        <div
          style={{
            backgroundColor: allPassed ? "var(--success-light)" : "var(--neutral-100)",
            border: `1px solid ${allPassed ? "var(--success)" : "var(--border)"}`,
            borderRadius: "var(--radius)",
            padding: "24px",
            marginBottom: "32px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "1.5rem",
              fontWeight: 600,
              margin: "0 0 8px",
              color: allPassed ? "var(--success)" : "var(--foreground)",
            }}
          >
            Tests Passed: {passedCount} / {totalCount}
          </p>
          {!allPassed && (
            <p
              style={{
                fontSize: "0.9375rem",
                color: "var(--accent)",
                margin: 0,
                fontWeight: 500,
              }}
            >
              Resolve all issues before shipping.
            </p>
          )}
          {allPassed && (
            <p
              style={{
                fontSize: "0.9375rem",
                color: "var(--success)",
                margin: "12px 0 0",
                fontWeight: 500,
              }}
            >
              All tests passed! Ready to ship.
            </p>
          )}
        </div>

        {/* Checklist */}
        <div
          style={{
            backgroundColor: "var(--neutral-100)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "24px",
            marginBottom: "24px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {testItems.map((item, index) => {
              const isChecked = checklist[item.id] || false;
              const isTooltipVisible = hoveredTooltip === item.id;

              return (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "12px",
                    backgroundColor: isChecked ? "var(--success-light)" : "var(--background)",
                    borderRadius: "var(--radius)",
                    border: `1px solid ${isChecked ? "var(--success)" : "var(--border)"}`,
                    transition: "all var(--transition-fast)",
                  }}
                >
                  {/* Checkbox */}
                  <div
                    onClick={() => toggleTest(item.id)}
                    style={{
                      width: "20px",
                      height: "20px",
                      minWidth: "20px",
                      borderRadius: "4px",
                      border: `2px solid ${isChecked ? "var(--success)" : "var(--neutral-400)"}`,
                      backgroundColor: isChecked ? "var(--success)" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      marginTop: "2px",
                    }}
                  >
                    {isChecked && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>

                  {/* Label and Tooltip */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "0.9375rem",
                          color: "var(--foreground)",
                          fontWeight: isChecked ? 500 : 400,
                          textDecoration: isChecked ? "line-through" : "none",
                          opacity: isChecked ? 0.7 : 1,
                        }}
                      >
                        {item.label}
                      </span>

                      {/* Tooltip trigger */}
                      <div
                        style={{ position: "relative" }}
                        onMouseEnter={() => setHoveredTooltip(item.id)}
                        onMouseLeave={() => setHoveredTooltip(null)}
                      >
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: "var(--neutral-400)",
                            cursor: "help",
                            textDecoration: "underline",
                            textDecorationStyle: "dotted",
                          }}
                        >
                          How to test
                        </span>

                        {/* Tooltip */}
                        {isTooltipVisible && (
                          <div
                            style={{
                              position: "absolute",
                              bottom: "100%",
                              left: "50%",
                              transform: "translateX(-50%)",
                              marginBottom: "8px",
                              padding: "8px 12px",
                              backgroundColor: "var(--neutral-800)",
                              color: "var(--neutral-100)",
                              fontSize: "0.8125rem",
                              borderRadius: "var(--radius)",
                              whiteSpace: "nowrap",
                              zIndex: 10,
                              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                            }}
                          >
                            {item.tooltip}
                            {/* Arrow */}
                            <div
                              style={{
                                position: "absolute",
                                top: "100%",
                                left: "50%",
                                transform: "translateX(-50%)",
                                border: "6px solid transparent",
                                borderTopColor: "var(--neutral-800)",
                              }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Number */}
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--neutral-400)",
                      fontWeight: 500,
                      minWidth: "24px",
                      textAlign: "right",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Button variant="secondary" size="sm" onClick={resetChecklist}>
            Reset Test Status
          </Button>

          {allPassed && (
            <Link href="/jt/08-ship" style={{ textDecoration: "none" }}>
              <Button variant="primary" size="sm">
                Proceed to Ship
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
