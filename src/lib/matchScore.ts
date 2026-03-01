import { Job } from "@/data/jobs";
import { UserPreferences } from "@/types/preferences";

export interface MatchResult {
  score: number;
  breakdown: {
    titleMatch: number;
    descriptionMatch: number;
    locationMatch: number;
    modeMatch: number;
    experienceMatch: number;
    skillsMatch: number;
    recentBonus: number;
    linkedInBonus: number;
  };
}

export function calculateMatchScore(job: Job, preferences: UserPreferences): MatchResult {
  const breakdown = {
    titleMatch: 0,
    descriptionMatch: 0,
    locationMatch: 0,
    modeMatch: 0,
    experienceMatch: 0,
    skillsMatch: 0,
    recentBonus: 0,
    linkedInBonus: 0,
  };

  // Parse user inputs
  const roleKeywords = preferences.roleKeywords
    .split(",")
    .map((k) => k.trim().toLowerCase())
    .filter((k) => k.length > 0);

  const userSkills = preferences.skills
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);

  const jobTitle = job.title.toLowerCase();
  const jobDescription = job.description.toLowerCase();
  const jobSkills = job.skills.map((s) => s.toLowerCase());

  // +25 if any roleKeyword appears in job.title
  if (roleKeywords.length > 0) {
    const titleMatch = roleKeywords.some((keyword) => jobTitle.includes(keyword));
    if (titleMatch) {
      breakdown.titleMatch = 25;
    }
  }

  // +15 if any roleKeyword appears in job.description
  if (roleKeywords.length > 0) {
    const descriptionMatch = roleKeywords.some((keyword) =>
      jobDescription.includes(keyword)
    );
    if (descriptionMatch) {
      breakdown.descriptionMatch = 15;
    }
  }

  // +15 if job.location matches preferredLocations
  if (preferences.preferredLocations.length > 0) {
    if (preferences.preferredLocations.includes(job.location)) {
      breakdown.locationMatch = 15;
    }
  }

  // +10 if job.mode matches preferredMode
  if (preferences.preferredMode.length > 0) {
    if (preferences.preferredMode.includes(job.mode)) {
      breakdown.modeMatch = 10;
    }
  }

  // +10 if job.experience matches experienceLevel
  if (preferences.experienceLevel) {
    if (job.experience === preferences.experienceLevel) {
      breakdown.experienceMatch = 10;
    }
  }

  // +15 if overlap between job.skills and user.skills
  if (userSkills.length > 0) {
    const skillOverlap = userSkills.some((skill) =>
      jobSkills.some((jobSkill) => jobSkill.includes(skill) || skill.includes(jobSkill))
    );
    if (skillOverlap) {
      breakdown.skillsMatch = 15;
    }
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    breakdown.recentBonus = 5;
  }

  // +5 if source is LinkedIn
  if (job.source === "LinkedIn") {
    breakdown.linkedInBonus = 5;
  }

  // Calculate total score and cap at 100
  const totalScore = Object.values(breakdown).reduce((sum, val) => sum + val, 0);
  const score = Math.min(totalScore, 100);

  return { score, breakdown };
}

export function getMatchScoreColor(score: number): string {
  if (score >= 80) return "var(--success)"; // green
  if (score >= 60) return "var(--warning)"; // amber
  if (score >= 40) return "var(--neutral-500)"; // neutral
  return "var(--neutral-400)"; // subtle grey
}

export function getMatchScoreBgColor(score: number): string {
  if (score >= 80) return "var(--success-light)";
  if (score >= 60) return "var(--warning-light)";
  if (score >= 40) return "var(--neutral-200)";
  return "var(--neutral-200)";
}
