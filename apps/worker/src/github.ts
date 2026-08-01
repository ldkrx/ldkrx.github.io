export type ContributionDay = {
  count: number;
  level: number;
};

export type Contributions = {
  username: string;
  total: number;
  days: Record<string, ContributionDay>;
};

export function parseContributions(html: string, username: string): Contributions | null {
  const cells = [...html.matchAll(/<td[^>]*class="ContributionCalendar-day"[^>]*>/g)];
  if (cells.length === 0) return null;

  const tooltips = new Map(
    [...html.matchAll(/for="([^"]+)"[^>]*>\s*([^<]+)\s*<\/tool-tip>/g)].map((match) => [
      match[1],
      match[2],
    ]),
  );
  const days: Record<string, ContributionDay> = {};

  for (const cell of cells) {
    const attrs = cell[0];
    const id = attrs.match(/id="([^"]+)"/)?.[1];
    const date = attrs.match(/data-date="([\d-]+)"/)?.[1];
    if (!date) continue;
    const level = Number(attrs.match(/data-level="(\d)"/)?.[1] ?? 0);
    const count = id ? Number(tooltips.get(id)?.match(/(\d+)\s+contributions? on/)?.[1] ?? 0) : 0;
    days[date] = { count, level };
  }

  const total =
    Number(html.match(/([\d,]+)\s*contributions?\s+in the last year/)?.[1]?.replace(",", "")) ||
    Object.values(days).reduce((sum, day) => sum + day.count, 0);
  return { username, total, days };
}
