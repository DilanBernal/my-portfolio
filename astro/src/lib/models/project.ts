export type ProjectId = "portfolio" | "inventory" | "unityGame";

export type Project = {
  id: ProjectId;
  technologies: string[];
  repository: string | null;
  demo: string | null;
};
