export type ExperienceId = "academicProjects" | "degreeProject";

export type ExperienceItem = {
  id: ExperienceId;
  current: boolean;
  technologies: string[];
};
