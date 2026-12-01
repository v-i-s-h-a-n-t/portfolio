export type EducationRecord = {
  id: string;
  institution: string;
  degree: string;
  yearlyGpa: {
    year: number;
    studyYear: number;
    score: string;
  }[];
};

export type ExperienceRecord = {
  id: string;
  organization: string;
  role: string;
  description?: string;
  startDate?: string;
  endDate?: string;
};
