import { profile } from "@/data/profile";
import type { EducationRecord, ExperienceRecord } from "@/types/journey";

export const education: EducationRecord[] = [
  {
    id: "usp-bachelor-software-engineering",
    institution: profile.university,
    degree: profile.degree,
    yearlyGpa: [
      { year: 2024, studyYear: 1, score: "4.31" },
      { year: 2025, studyYear: 2, score: "4.5" },
      { year: 2026, studyYear: 3, score: "4.375" },
    ],
  },
];

export const experience: ExperienceRecord[] = [];
