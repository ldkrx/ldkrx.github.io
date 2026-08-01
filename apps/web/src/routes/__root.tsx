import { Outlet, createRootRoute, useRouter } from "@tanstack/react-router";

import { GameOfLife } from "@/components/game-of-life";
import { Button } from "@/components/ui/button";
import "../styles.css";

export const Route = createRootRoute({ component: RootComponent, errorComponent: RootError });

function RootComponent() {
  return (
    <>
      <GameOfLife />
      <main className="py-4 sm:py-8 grid gap-8 relative z-10">
        <Outlet />
      </main>
    </>
  );
}

function RootError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <main className="py-4 sm:py-8 grid gap-8 relative z-10 max-w-3xl w-full mx-auto px-4">
      <h1 className="font-heading text-2xl font-medium">That page could not be found.</h1>
      <p className="text-sm text-muted-foreground">{error.message}</p>
      <div className="flex gap-2">
        <Button onClick={reset}>Try again</Button>
        <Button variant="outline" onClick={() => router.navigate({ to: "/" })}>
          Back to home
        </Button>
      </div>
    </main>
  );
}
