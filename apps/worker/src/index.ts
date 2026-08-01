import { parseContributions } from "./github.js";

const username = "ldkrx";
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, s-maxage=300",
};

function json(data: unknown, status: number) {
  return Response.json(data, { status, headers });
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);

    try {
      const response = await fetch(`https://github.com/users/${username}/contributions`, {
        headers: { "User-Agent": "ldkrx.github.io", Accept: "text/html" },
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
      const contributions = parseContributions(await response.text(), username);
      if (!contributions) throw new Error("Could not parse contributions");
      return json(contributions, 200);
    } catch {
      return json({ error: "Failed to fetch contributions" }, 502);
    }
  },
};
