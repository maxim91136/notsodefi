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
