import { Link, createFileRoute } from "@tanstack/react-router";

import { getProject } from "#/lib/projects";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => getProject(params.projectId),
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();

  return (
    <article className={`detail-page accent-${project.accent}`}>
      <Link to="/" className="back-link" search={{ q: "", status: "all" }}>
        ← All projects
      </Link>
      <div className="detail-heading">
        <p className="eyebrow">Project note / {project.status}</p>
        <h1>{project.name}</h1>
        <p className="detail-summary">{project.summary}</p>
      </div>
      <div className="detail-grid">
        <div className="detail-panel">
          <p className="eyebrow">What this route demonstrates</p>
          <h2>Params become data.</h2>
          <p>
            The <code>projectId</code> URL parameter is validated by the generated route tree and
            passed directly to this route loader.
          </p>
        </div>
        <div className="detail-panel dark-panel">
          <span className="card-status">Loader complete</span>
          <p className="quote">“Good navigation makes the next useful thing feel close.”</p>
          <span className="card-meta">Last updated {project.updated}</span>
        </div>
      </div>
    </article>
  );
}
