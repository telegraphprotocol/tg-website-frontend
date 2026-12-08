const LEADERBOARD_API_BASE_URL = "https://devnode.telegraphprotocol.com";
const DAEMON_API_BASE_URL = "https://devnode.telegraphprotocol.com/daemon";
// Comfortably exceeds any real daemon retention window -- stand-in for "all time"
// since there's no dedicated lifetime-count endpoint (same approach telegraph-explorer uses).
const ALL_TIME_SINCE_HOURS = 24 * 365 * 5;
// The miners list is ~5MB, over Next's 2MB fetch-cache limit, so the result is cached here instead
const TTL_MS = 5 * 60 * 1000;
// A hung upstream must not block page rendering or leave a refresh in flight forever
const FETCH_TIMEOUT_MS = 8000;

export type NetworkStats = {
  totalMiners: number | null;
  totalTransactions: number | null;
};

// Last successful values, kept in server memory between requests
let lastGood: NetworkStats = { totalMiners: null, totalTransactions: null };
let fetchedAt = 0;
let inflight: Promise<NetworkStats> | null = null;

async function fetchStats(): Promise<NetworkStats> {
  const [minersRes, signalsRes] = await Promise.allSettled([
    fetch(`${LEADERBOARD_API_BASE_URL}/miner-dispatcher/integrations`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    }),
    fetch(
      `${DAEMON_API_BASE_URL}/api/questions?sort=recent&order=desc&since_hours=${ALL_TIME_SINCE_HOURS}&limit=1&offset=0`,
      { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) },
    ),
  ]);

  let totalMiners: number | null = null;
  if (minersRes.status === "fulfilled" && minersRes.value.ok) {
    const data = (await minersRes.value.json()) as { kind?: string }[];
    if (Array.isArray(data)) {
      totalMiners = data.filter((entry) => entry.kind === "miner").length;
    }
  }

  let totalTransactions: number | null = null;
  if (signalsRes.status === "fulfilled" && signalsRes.value.ok) {
    const data = (await signalsRes.value.json()) as { total?: number };
    totalTransactions = typeof data.total === "number" ? data.total : null;
  }

  // A failed upstream call must not blank a stat that was fine a moment ago: fall back to the last good value
  lastGood = {
    totalMiners: totalMiners ?? lastGood.totalMiners,
    totalTransactions: totalTransactions ?? lastGood.totalTransactions,
  };
  // If both calls failed and nothing was ever cached, leave fetchedAt unset so the next request retries
  if (lastGood.totalMiners !== null || lastGood.totalTransactions !== null) {
    fetchedAt = Date.now();
  }
  return lastGood;
}

function refresh(): Promise<NetworkStats> {
  inflight ??= fetchStats().finally(() => {
    inflight = null;
  });
  return inflight;
}

// Serves the cached value instantly; once it is older than TTL_MS it is refreshed in the background.
// Only the very first call after a server start has to wait for the upstream APIs.
export async function getNetworkStats(): Promise<NetworkStats> {
  if (fetchedAt === 0) return refresh();
  if (Date.now() - fetchedAt > TTL_MS) void refresh();
  return lastGood;
}
