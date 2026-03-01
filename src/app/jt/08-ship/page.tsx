"use client";

import React from "react";
import { useTestChecklist } from "@/hooks/useTestChecklist";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function ShipPage() {
  const { isLoaded, allPassed } = useTestChecklist();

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

  // LOCKED STATE: Not all tests passed
  if (!allPassed) {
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
            maxWidth: "480px",
            textAlign: "center",
            backgroundColor: "var(--neutral-100)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "48px 32px",
          }}
        >
          {/* Lock Icon */}
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "var(--accent-light)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.75rem",
              fontWeight: 600,
              margin: "0 0 12px",
              color: "var(--foreground)",
            }}
          >
            Shipping Locked
          </h1>

          <p
            style={{
              fontSize: "1rem",
              color: "var(--neutral-500)",
              margin: "0 0 24px",
            }}
          >
            Complete all tests before shipping.
          </p>

          <Link href="/jt/07-test" style={{ textDecoration: "none" }}>
            <Button variant="primary">Go to Test Checklist</Button>
          </Link>
        </div>
      </div>
    );
  }

  // UNLOCKED STATE: All tests passed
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
          maxWidth: "480px",
          textAlign: "center",
          backgroundColor: "var(--success-light)",
          border: "1px solid var(--success)",
          borderRadius: "var(--radius)",
          padding: "48px 32px",
        }}
      >
        {/* Check Icon */}
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            backgroundColor: "var(--success)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
          }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.75rem",
            fontWeight: 600,
            margin: "0 0 12px",
            color: "var(--success)",
          }}
        >
          Ready to Ship
        </h1>

        <p
          style={{
            fontSize: "1rem",
            color: "var(--foreground)",
            margin: "0 0 8px",
          }}
        >
          All 10 tests have been completed successfully.
        </p>

        <p
          style={{
            fontSize: "0.9375rem",
            color: "var(--neutral-600)",
            margin: "0 0 32px",
          }}
        >
          The application is ready for deployment.
        </p>

        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href="/jt/07-test" style={{ textDecoration: "none" }}>
            <Button variant="secondary">Review Tests</Button>
          </Link>
          <Link href="/" style={{ textDecoration: "none" }}>
            <Button variant="primary">Go to App</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
