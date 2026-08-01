import { describe, expect, it } from "vite-plus/test";

import { parseContributions } from "./github.js";

describe("parseContributions", () => {
  it("parses GitHub contribution cells and tooltips", () => {
    const html =
      '<td class="ContributionCalendar-day" id="day" data-date="2026-08-01" data-level="3"></td><tool-tip for="day">4 contributions on August 1, 2026</tool-tip>';
    expect(parseContributions(html, "ldkrx")).toEqual({
      username: "ldkrx",
      total: 4,
      days: { "2026-08-01": { count: 4, level: 3 } },
    });
  });
});
