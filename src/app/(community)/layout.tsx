import type { ReactNode } from 'react';

/**
 * Route group layout for content-driven pages (events, blog, gallery).
 *
 * Route groups add ZERO URL segments — `(community)/events/page.tsx` serves
 * `/events`. What they buy us (ARCHITECTURE.md §10.2):
 *   • distinct layouts without polluting the URL,
 *   • clean ownership boundaries that map onto CODEOWNERS,
 *   • a pre-built seam for the auth-gated (dashboard) group.
 *
 * TODO(@gdgpce/events-pod, M4): add breadcrumbs and BreadcrumbList JSON-LD
 * here so every content page inherits them.
 */
export default function CommunityLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
