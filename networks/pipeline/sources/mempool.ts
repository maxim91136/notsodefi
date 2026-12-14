// mempool.space API with a fallback: the same open-source software runs as a public
// mirror at mempool.emzy.de (also used by SatoshisGrid). Each host gets a time limit,
// so one slow host cannot stall the daily run; the first good answer wins.
const HOSTS = ["https://mempool.space", "https://mempool.emzy.de"];
const TIMEOUT_MS = 30_000;

/** GET a mempool.space API path (e.g. "/api/v1/mining/pools/1w"), trying the mirror if the main host fails. */
export async function fetchMempool<T>(path: string, what: string): Promise<T> {
  const problems: string[] = [];
  for (const host of HOSTS) {
    try {
      const res = await fetch(host + path, { signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (res.ok) return (await res.json()) as T;
      problems.push(`${new URL(host).host} ${what} request failed: ${res.status} ${res.statusText}`);
    } catch (err) {
      problems.push(`${new URL(host).host} ${what} request failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  throw new Error(problems.join("; "));
}
