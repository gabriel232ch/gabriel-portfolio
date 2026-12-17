import { defineMiddleware } from 'astro:middleware';
import { localizeDocument } from './i18n/document';

// Astro prerenders both languages. Only the Chinese routes pass through
// this build-time transform. No translation bundle or fetch on page load.
export const onRequest = defineMiddleware(async ({ url }, next) => {
  const response = await next();
  if (!url.pathname.startsWith('/zh/') || !response.headers.get('content-type')?.includes('text/html')) return response;
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(localizeDocument(await response.text()), { status: response.status, headers });
});
