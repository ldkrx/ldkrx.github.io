export type ContributionDay = { count: number; level: number };
export type Contributions = {
  username: string;
  total: number;
  days: Record<string, ContributionDay>;
};

export const contributionsApiUrl =
  import.meta.env.VITE_CONTRIBUTIONS_API_URL ?? "https://contributions.heavenaldrico.workers.dev";
