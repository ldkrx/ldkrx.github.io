import { Link, Outlet, createRootRoute, useRouter } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";

import "../styles.css";

export const Route = createRootRoute({
  component: RootComponent,
  pendingComponent: PendingScreen,
  errorComponent: RootError,
});

function RootComponent() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Field notes home">
          <span className="brand-mark">fn</span>
          <span>field notes</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <Link to="/" activeProps={{ className: "active" }}>
            Projects
          </Link>
          <a href="https://tanstack.com/router" target="_blank" rel="noreferrer">
            Router docs <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      <main className="site-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>Typed routes, calmer interfaces.</span>
        <span>Built with TanStack Router</span>
      </footer>
      <TanStackDevtools
        config={{ position: "bottom-right" }}
        plugins={[
          {
            name: "TanStack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </div>
  );
}

function PendingScreen() {
  return (
    <div className="state-card" role="status">
      <span className="loader-dot" />
      <p>Following the thread...</p>
    </div>
  );
}

function RootError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  return (
    <div className="state-card error-card">
      <p className="eyebrow">A loose thread</p>
      <h1>That page did not come together.</h1>
      <p>{error.message}</p>
      <div className="button-row">
        <button type="button" onClick={reset}>
          Try again
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={() => router.navigate({ to: "/" })}
        >
          Back to projects
        </button>
      </div>
    </div>
  );
}
