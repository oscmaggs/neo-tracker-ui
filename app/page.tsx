"use client";
import { useCallback, useEffect, useState } from "react";
import { fetchApproaches } from "@/lib/api";
import { Approach } from "@/lib/types";
import StatCard from "@/components/StatCard";
import IngestButton from "@/components/IngestButton";
import ApproachTable from "@/components/ApproachTable";

export default function Home() {
  const [approaches, setApproaches] = useState<Approach[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchApproaches();
      setApproaches(data);
      setLastUpdated(new Date());
    } catch {
      setError("Could not reach the API. Make sure your FastAPI server is running on port 8000.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load, refreshKey]);

  const hazardousCount = approaches.filter(a => a.is_hazardous).length;
  const closestLD = approaches.length > 0
    ? Math.min(...approaches.map(a => a.miss_distance_lunar)).toFixed(1)
    : "—";

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-blue-950 flex items-center justify-center text-blue-300 text-lg">
              ☄
            </div>
            <h1 className="text-xl font-medium text-gray-900 dark:text-gray-100">NEO Tracker</h1>
          </div>
          <p className="text-sm text-gray-400 ml-11">
            Near-Earth Object close approaches · NASA NeoWs API
            {lastUpdated && (
              <span className="ml-2">
                · updated {lastUpdated.toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit" })}
              </span>
            )}
          </p>
        </div>
        <IngestButton onDone={() => setRefreshKey(k => k + 1)} />
      </div>

      <div className="grid grid-cols-4 gap-3 mb-8">
        <StatCard label="Approaches this week" value={approaches.length} />
        <StatCard label="Potentially hazardous" value={hazardousCount} danger={hazardousCount > 0} />
        <StatCard label="Closest approach" value={closestLD === "—" ? "—" : `${closestLD} LD`} danger={parseFloat(closestLD) < 5} />
        <StatCard label="Asteroids tracked" value={
          loading ? "…" : new Set(approaches.map(a => a.asteroid_id)).size
        } />
      </div>

      {error ? (
        <div className="rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 p-4 text-sm text-red-700 dark:text-red-300">
          {error}
        </div>
      ) : loading ? (
        <div className="text-sm text-gray-400 text-center py-16">Loading approaches…</div>
      ) : (
        <ApproachTable approaches={approaches} refreshKey={refreshKey} />
      )}

      <p className="mt-6 text-xs text-gray-400 text-center">
        Data sourced from{" "}
        <a href="https://api.nasa.gov" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">
          NASA NeoWs
        </a>
        . Miss distances in lunar distances (1 LD ≈ 384,400 km).
      </p>
    </main>
  );
}
