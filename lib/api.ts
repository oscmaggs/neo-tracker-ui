import { Approach } from "./types";

const BASE = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/$/, "");

export async function fetchApproaches(hazardous?: boolean): Promise<Approach[]> {
  const params = new URLSearchParams({ upcoming: "true", limit: "100" });
  if (hazardous !== undefined) params.set("hazardous", String(hazardous));
  const res = await fetch(`${BASE}/approaches?${params}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

export async function ingest(days = 7): Promise<{ asteroids_seen: number; approaches_in_feed: number; approaches_added: number }> {
  const res = await fetch(`${BASE}/ingest?days=${days}`, { method: "POST", cache: "no-store" });
  if (!res.ok) throw new Error(`Ingest error ${res.status}`);
  return res.json();
}
