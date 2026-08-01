import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SkillMarquee } from "@/components/sections/skill-marquee";
import { projects } from "@/data";
import type { Project } from "@/data";
import { IconExternalLink } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

export function ProjectsSection() {
  return (
    <section className="max-w-3xl w-full mx-auto px-4 space-y-4">
      <div className="font-medium">Projects</div>
      <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const card = (
    <Card className="hover:ring hover:ring-ring hover:cursor-pointer transition group">
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription className="line-clamp-2">{project.short_description}</CardDescription>
        <CardAction className="opacity-0 group-hover:opacity-100 transition-opacity">
          <Badge variant="link">
            Open <IconExternalLink />
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="relative h-7 overflow-hidden py-1 mt-auto">
        <SkillMarquee skills={project.skills} />
      </CardFooter>
    </Card>
  );

  if (project.slug) {
    return (
      <Link to="/projects/$projectId" params={{ projectId: project.slug }}>
        {card}
      </Link>
    );
  }

  if (project.link) {
    return (
      <a href={project.link} target="_blank" rel="noopener noreferrer">
        {card}
      </a>
    );
  }

  return card;
}
