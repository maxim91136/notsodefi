// Test stand-in for next/dynamic: client-only parts (ssr: false) render nothing on the server,
// as in the real build. The loader is still called, so the module is loaded and checked.
export const loaded = [];

export default function dynamic(loader) {
  const pending = Promise.resolve()
    .then(loader)
    .then((m) => loaded.push(m))
    .catch((e) => loaded.push(e));
  function Dynamic() {
    return null;
  }
  Dynamic.pending = pending;
  return Dynamic;
}
