import { describe, expect, it } from "vite-plus/test";

import { getProject, projects } from "./projects";

describe("projects", () => {
  it("includes every migrated project", () => {
    expect(projects.map((project) => project.slug)).toEqual([
      "erp",
      "silaksa",
      "permata-regency",
      "toefl",
    ]);
  });

  it("finds a project by its public route slug", () => {
    expect(getProject("erp").title).toBe("ERP");
  });

  it("throws for an unknown route slug", () => {
    expect(() => getProject("missing")).toThrow('The project "missing" could not be found.');
  });
});
