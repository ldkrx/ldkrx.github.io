import { projects } from "@/data";

export { projects };

export function getProject(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`The project "${slug}" could not be found.`);
  return project;
}
