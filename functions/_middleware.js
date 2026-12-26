// The site lives at notsodefi.com. The free second address that Cloudflare Pages gives every project
// (notsodefi.pages.dev) forwards there for good. Addresses of single deployments are not touched.
export const HOST = 'notsodefi.pages.dev';

export function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname !== HOST) return context.next();
  return Response.redirect(`https://notsodefi.com${url.pathname}${url.search}`, 301);
}
