export type ExperienceId = "academicProjects" | "degreeProject";

export type ExperienceItem = {
  id: ExperienceId;
  current: boolean;
  technologies: string[];
  period: {
    startDate: Date | string;
    endDate: Date | string;
  }
};
