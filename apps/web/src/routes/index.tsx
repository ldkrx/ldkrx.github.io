import { createFileRoute } from "@tanstack/react-router";

import { ActivitiesSection } from "@/components/sections/activities-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  return (
    <>
      <HeroSection now={Date.now()} />
      <ActivitiesSection />
      <ProjectsSection />
    </>
  );
}
