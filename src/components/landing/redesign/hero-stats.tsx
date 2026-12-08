"use client";

import { useEffect, useState } from "react";
import type { NetworkStats as Stats } from "@/lib/network-stats";

const POLL_MS = 30_000;

function formatCount(n: number | null): string {
  if (n === null) return "—";
  return n.toLocaleString("en-US");
}

function Stat({
  value,
  label,
  live,
}: {
  value: string;
  label: string;
  live?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-1 px-4">
      <span className="flex items-center gap-1.5 text-[20px] font-medium tabular-nums text-[var(--tg-fg)] sm:text-[24px]">
        {value}
        {live ? (
          <span
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            title="Live"
          />
        ) : null}
      </span>
      <span className="whitespace-pre-line text-center text-[10px] uppercase tracking-[0.15em] text-[var(--tg-fg-faint)]">
        {label}
      </span>
    </div>
  );
}

// `initial` is rendered on the server from the cached live stats, so the real numbers are in the first paint
export function HeroStats({ initial }: { initial: Stats }) {
  const [stats, setStats] = useState<Stats>(initial);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/network-stats", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as Stats;
        if (cancelled) return;
        // A null from the API means that upstream call failed: keep what is already shown
        setStats((prev) => ({
          totalMiners: data.totalMiners ?? prev.totalMiners,
          totalTransactions: data.totalTransactions ?? prev.totalTransactions,
        }));
      } catch {
        // silently keep last-known values on transient network failure
      }
    };
    load();
    const id = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return (
    <div className="mt-10 flex flex-wrap items-stretch justify-center divide-x divide-[var(--tg-line)]">
      <Stat
        value={formatCount(stats.totalTransactions)}
        label={"Intelligence\nRequests"}
        live
      />
      <Stat
        value={formatCount(stats.totalMiners)}
        label={"Intelligence\nProviders"}
        live
      />
      <Stat value="150+" label={"Applications\nbuilt"} />
    </div>
  );
}
