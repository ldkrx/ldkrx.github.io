import { createFileRoute } from "@tanstack/react-router";
import { IconBrandWhatsapp, IconExternalLink } from "@tabler/icons-react";

import { BackButton } from "@/components/ui/back-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.projectId);
    if (!project) throw new Error(`The project "${params.projectId}" could not be found.`);
    return project;
  },
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const pictures = project.pictures ?? [];

  return (
    <article className="max-w-3xl w-full mx-auto px-4 space-y-8">
      <BackButton />
      <header className="grid gap-4">
        <h1 className="font-heading text-2xl font-medium">{project.title}</h1>
        <p className="text-sm">{project.short_description}</p>
        <div className="flex flex-wrap gap-2 text-sm">
          {project.skills.map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.link ? (
            <Button
              nativeButton={false}
              render={<a href={project.link} target="_blank" rel="noopener noreferrer" />}
            >
              Visit site <IconExternalLink data-icon="inline-end" />
            </Button>
          ) : null}
          {project.request_button ? (
            <Button
              nativeButton={false}
              render={
                <a href="https://wa.me/628819305047" target="_blank" rel="noopener noreferrer" />
              }
            >
              <IconBrandWhatsapp data-icon="inline-start" />
              Request a demo
            </Button>
          ) : null}
        </div>
      </header>
      <div className="grid gap-4 text-sm leading-relaxed">
        {project.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {project.sections?.map((section) => (
        <section key={section.heading} className="grid gap-3">
          {section.heading ? (
            <h2 className="font-heading text-base font-medium">{section.heading}</h2>
          ) : null}
          <ul className="grid gap-2 pl-5 text-sm leading-relaxed list-disc">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      {project.notes ? (
        <section className="grid gap-3">
          <h2 className="font-heading text-base font-medium">Notes</h2>
          <ul className="grid gap-2 pl-5 text-sm leading-relaxed list-disc">
            {project.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {pictures.length > 0 ? (
        <section className="grid gap-3">
          <h2 className="font-heading text-base font-medium">Screenshots</h2>
          <div className="grid gap-4">
            {pictures.map((picture, index) => (
              <img
                key={picture}
                src={`/projects/${project.slug}/${picture}`}
                alt={`${project.title} screenshot ${index + 1}`}
                className="rounded-lg border border-border w-full h-auto"
              />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
