export type ProjectStatus = "active" | "paused";

export type Project = {
  id: string;
  name: string;
  summary: string;
  status: ProjectStatus;
  updated: string;
  accent: string;
};

const projects: Project[] = [
  {
    id: "router-lab",
    name: "Router Lab",
    summary: "A small playground for typed navigation and data loading.",
    status: "active",
    updated: "Today",
    accent: "violet",
  },
  {
    id: "signal-garden",
    name: "Signal Garden",
    summary: "A calm dashboard for turning noisy inputs into clear signals.",
    status: "active",
    updated: "Yesterday",
    accent: "mint",
  },
  {
    id: "night-shift",
    name: "Night Shift",
    summary: "A focused workspace for planning deep work across a week.",
    status: "paused",
    updated: "Last week",
    accent: "amber",
  },
];

export async function getProjects(query: string, status: ProjectStatus | "all") {
  await new Promise((resolve) => setTimeout(resolve, 350));

  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesQuery =
      !normalizedQuery ||
      `${project.name} ${project.summary}`.toLowerCase().includes(normalizedQuery);
    const matchesStatus = status === "all" || project.status === status;

    return matchesQuery && matchesStatus;
  });
}

export async function getProject(projectId: string) {
  await new Promise((resolve) => setTimeout(resolve, 450));

  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    throw new Error(`The project "${projectId}" could not be found.`);
  }

  return project;
}
