// React is a package dependency: present after `npm ci`, missing in a bare clone.
// Render tests ask here and skip themselves when it is missing.
export async function needsReact() {
  try {
    const react = await import('react');
    const server = await import('react-dom/server');
    return { react, server };
  } catch {
    return {};
  }
}

/** Runs the build step for the networks data (scripts/networks/prepare-data.mjs) when its output is missing.
 * Writes into a temporary folder first and moves data/ into place in one step, so test files running
 * at the same time never read a half-written file. */
export async function ensureNetworksData() {
  const { existsSync, mkdtempSync, mkdirSync, renameSync, rmSync } = await import('node:fs');
  const path = (await import('node:path')).default;
  const { fileURLToPath } = await import('node:url');
  const pub = fileURLToPath(new URL('../public/networks', import.meta.url));
  if (existsSync(path.join(pub, 'data', 'hosts.json'))) return;
  mkdirSync(pub, { recursive: true });
  const tmp = mkdtempSync(path.join(pub, '.tmp-')); // same disk as the target, so the move is one rename
  const log = console.log;
  console.log = () => {};
  process.env.NETWORKS_PUB = tmp;
  try {
    await import('../scripts/networks/prepare-data.mjs');
  } finally {
    console.log = log;
    delete process.env.NETWORKS_PUB;
  }
  try {
    renameSync(path.join(tmp, 'data'), path.join(pub, 'data'));
  } catch {
    // another test file was quicker: its copy is the same
  }
  rmSync(tmp, { recursive: true, force: true });
}
