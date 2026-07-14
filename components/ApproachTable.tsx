"use client";
import { useState, useTransition } from "react";
import { Approach } from "@/lib/types";
import DistanceBar from "./DistanceBar";

function fmt(n: number) {
  return n.toLocaleString("en-AU", { maximumFractionDigits: 0 });
}

function formatDate(s: string) {
  const d = new Date(s.replace(" ", "T") + "Z");
  return isNaN(d.getTime()) ? s : d.toLocaleString("en-AU", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false,
  });
}

interface Props {
  approaches: Approach[];
  refreshKey: number;
}

export default function ApproachTable({ approaches }: Props) {
  const [filter, setFilter] = useState<"all" | "hazardous">("all");
  const [, startTransition] = useTransition();

  const visible = filter === "hazardous" ? approaches.filter(a => a.is_hazardous) : approaches;
  const hazardousCount = approaches.filter(a => a.is_hazardous).length;

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => startTransition(() => setFilter("all"))}
          className={`px-3 py-1 text-xs rounded-lg border transition-colors ${
            filter === "all"
              ? "bg-blue-50 border-blue-300 text-blue-700 dark:bg-blue-950 dark:border-blue-700 dark:text-blue-300"
              : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800"
          }`}
        >
          All ({approaches.length})
        </button>
        <button
          onClick={() => startTransition(() => setFilter("hazardous"))}
          className={`px-3 py-1 text-xs rounded-lg border transition-colors ${
            filter === "hazardous"
              ? "bg-red-50 border-red-300 text-red-700 dark:bg-red-950 dark:border-red-700 dark:text-red-300"
              : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800"
          }`}
        >
          ⚠ Hazardous ({hazardousCount})
        </button>
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-gray-400 py-8 text-center">No approaches found. Try refreshing from NASA.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-3 w-[28%]">Name</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-3 w-[16%]">Approach</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-3 w-[14%]">Size (m)</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-3 w-[13%]">Speed (km/h)</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-3 w-[21%]">Miss distance</th>
                <th className="text-left text-xs font-medium text-gray-400 px-4 py-3 w-[8%]">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((a, i) => (
                <tr
                  key={`${a.asteroid_id}-${i}`}
                  className={`border-b border-gray-100 dark:border-gray-800 last:border-0 transition-colors ${
                    a.is_hazardous
                      ? "bg-red-50 dark:bg-red-950/30"
                      : "bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  }`}
                >
                  <td className="px-4 py-3">
                    <a
                      href={a.jpl_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-medium truncate block max-w-[180px] hover:underline ${
                        a.is_hazardous ? "text-red-700 dark:text-red-300" : "text-gray-900 dark:text-gray-100"
                      }`}
                    >
                      {a.name}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs">{formatDate(a.approach_date)}</td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs">
                    {fmt(a.diameter_min_m)} – {fmt(a.diameter_max_m)}
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs">{fmt(a.velocity_kph)}</td>
                  <td className="px-4 py-3">
                    <DistanceBar lunar={a.miss_distance_lunar} hazardous={a.is_hazardous} />
                  </td>
                  <td className="px-4 py-3">
                    {a.is_hazardous ? (
                      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 whitespace-nowrap">
                        ⚠ Risk
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800">
                        ✓ Safe
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
