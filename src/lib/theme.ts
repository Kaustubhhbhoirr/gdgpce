/**
 * Theme constants — deliberately in a NON-CLIENT module.
 *
 * ⚠️  Do not move this back into `components/providers/theme-provider.tsx`.
 *
 * That file is `'use client'`. When a Server Component imports a *value* from a
 * client module, Next.js does not give it the value — it gives back a client
 * reference proxy. Interpolating that proxy into the inline theme script in
 * `src/app/layout.tsx` stringified it into:
 *
 *   localStorage.getItem('function(){throw Error("Attempted to call
 *   THEME_STORAGE_KEY() from the server but THEME_STORAGE_KEY is on the
 *   client...")}')
 *
 * …which is a JavaScript syntax error. The build passed, the tests passed, and
 * the page still rendered — the theme simply never applied and the console
 * carried an uncaught SyntaxError.
 *
 * Values shared between server and client code belong in a plain module like
 * this one.
 */

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'gdgpce-theme';
