import { flags } from '@/config/flags';

export interface NavItem {
  label: string;
  href: string;
  /** Hidden from navigation while false. The route still exists. */
  enabled?: boolean;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

/**
 * Primary navigation — MAXIMUM 6 ITEMS (Hick's Law, ARCHITECTURE.md §3.1).
 *
 * Ordering is deliberate:
 *  - Events first: highest-intent destination and the reason most people arrive.
 *  - Contact is NOT here. It lives in the footer, where people look for it —
 *    giving it a header slot costs one that Events or Resources deserves more.
 *  - "Join" is a BUTTON, not a nav link (see `primaryCta`). One unmistakable
 *    primary action per viewport; competing primaries produce paralysis.
 *
 * Append-only, one entry per line, so parallel additions merge cleanly.
 */
export const primaryNav: NavItem[] = [
  { label: 'Events', href: '/events' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Domains', href: '/domains', enabled: flags.domains },
  { label: 'Resources', href: '/resources', enabled: flags.resources },
  { label: 'FAQ', href: '/faq' },
];

/** The single conversion destination. Every CTA on the site funnels here. */
export const primaryCta: NavItem = { label: 'Join us', href: '/join' };

/**
 * Footer — four columns (ARCHITECTURE.md §3.2).
 *
 * The footer is where a visitor who landed cold on an event page ends up.
 * Treat it as a second homepage, not as legal exhaust.
 */
export const footerNav: NavSection[] = [
  {
    title: 'Explore',
    items: [
      { label: 'Events', href: '/events' },
      { label: 'Team', href: '/team' },
      { label: 'About', href: '/about' },
      { label: 'Gallery', href: '/gallery', enabled: flags.gallery },
      { label: 'Blog', href: '/blog', enabled: flags.blog },
    ],
  },
  {
    title: 'Community',
    items: [
      { label: 'Join us', href: '/join' },
      { label: 'Code of Conduct', href: '/code-of-conduct' },
      { label: 'Resources', href: '/resources', enabled: flags.resources },
      { label: 'Sponsor us', href: '/sponsors', enabled: flags.sponsors },
    ],
  },
  {
    title: 'Connect',
    items: [
      { label: 'Contact', href: '/contact' },
      { label: 'Instagram', href: 'https://instagram.com/gdgpce', external: true },
      { label: 'LinkedIn', href: 'https://linkedin.com/company/gdgpce', external: true },
      {
        label: 'Contribute on GitHub',
        href: 'https://github.com/The-4Script/gdgpce',
        external: true,
      },
    ],
  },
  {
    title: 'Legal',
    items: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Code of Conduct', href: '/code-of-conduct' },
    ],
  },
];

/** Drops flag-disabled entries. Call this before rendering any nav list. */
export function visibleItems(items: NavItem[]): NavItem[] {
  return items.filter((item) => item.enabled !== false);
}
