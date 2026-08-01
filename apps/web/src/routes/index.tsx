import { z } from "zod";
import { zodValidator } from "@tanstack/zod-adapter";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";

import { getProjects } from "#/lib/projects";

const searchSchema = z.object({
  q: z.string().catch(""),
  status: z.enum(["all", "active", "paused"]).catch("all"),
});

export const Route = createFileRoute("/")({
  validateSearch: zodValidator(searchSchema),
  loaderDeps: ({ search }) => ({ query: search.q, status: search.status }),
  loader: ({ deps }) => getProjects(deps.query, deps.status),
  component: ProjectsPage,
  pendingComponent: ProjectsPending,
});

function ProjectsPage() {
  const projects = Route.useLoaderData();
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });

  return (
    <>
      <section className="hero">
        <p className="eyebrow">A tiny workspace for big ideas</p>
        <h1>Keep the good threads in view.</h1>
        <p className="hero-copy">
          A deliberately small catalog showing how URL state, loaders, and typed navigation can work
          together.
        </p>
      </section>

      <section className="toolbar" aria-label="Project filters">
        <label className="search-field">
          <span className="sr-only">Search projects</span>
          <input
            value={q}
            placeholder="Search projects"
            onChange={(event) =>
              navigate({ search: (previous) => ({ ...previous, q: event.target.value }) })
            }
          />
          <span aria-hidden="true">⌕</span>
        </label>
        <div className="filter-list" role="group" aria-label="Filter by status">
          {(["all", "active", "paused"] as const).map((value) => (
            <Link
              key={value}
              to="/"
              search={(previous) => ({ ...previous, status: value })}
              activeOptions={{ includeSearch: true }}
              activeProps={{ className: "filter active" }}
              inactiveProps={{ className: "filter" }}
            >
              {value}
            </Link>
          ))}
        </div>
      </section>

      <section className="project-grid" aria-live="polite">
        {projects.length > 0 ? (
          projects.map((project) => (
            <Link
              key={project.id}
              to="/projects/$projectId"
              params={{ projectId: project.id }}
              className={`project-card accent-${project.accent}`}
            >
              <span className="card-status">{project.status}</span>
              <h2>{project.name}</h2>
              <p>{project.summary}</p>
              <span className="card-meta">
                Updated {project.updated} <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))
        ) : (
          <div className="empty-card">
            <p className="eyebrow">Nothing here yet</p>
            <h2>Try a softer search.</h2>
            <Link to="/" search={{ q: "", status: "all" }}>
              Clear filters
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

function ProjectsPending() {
  return (
    <div className="project-grid">
      <div className="skeleton-card" />
      <div className="skeleton-card" />
      <div className="skeleton-card" />
    </div>
  );
}
