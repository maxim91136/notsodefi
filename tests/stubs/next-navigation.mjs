// Test stand-in for next/navigation: the real module needs a mounted App Router.
// Tests set globalThis.__testPath (and optionally __testSearch) before rendering.
export function usePathname() {
  return globalThis.__testPath ?? '/';
}
export function useSearchParams() {
  return new URLSearchParams(globalThis.__testSearch ?? '');
}
export function useParams() {
  return globalThis.__testParams ?? {};
}
const calls = [];
export const routerCalls = calls;
export function useRouter() {
  return {
    push: (href) => calls.push(['push', href]),
    replace: (href) => calls.push(['replace', href]),
    back: () => calls.push(['back']),
    forward: () => calls.push(['forward']),
    refresh: () => calls.push(['refresh']),
    prefetch: () => {},
  };
}
export function notFound() {
  const e = new Error('NEXT_NOT_FOUND');
  e.digest = 'NEXT_NOT_FOUND';
  throw e;
}
export function redirect(href) {
  const e = new Error('NEXT_REDIRECT ' + href);
  e.digest = 'NEXT_REDIRECT';
  throw e;
}
