import { describe, expect, it } from "vite-plus/test";

import { getProject, getProjects } from "./projects";

describe("projects data", () => {
  it("filters projects by search and status", async () => {
    const results = await getProjects("router", "active");

    expect(results.map((project) => project.id)).toEqual(["router-lab"]);
  });

  it("loads a project by its typed route id", async () => {
    await expect(getProject("missing")).rejects.toThrow("could not be found");
  });
});
