/**
 * Site-level configuration — the single source of truth for identity metadata.
 *
 * TODO(committee): several values below are placeholders pending the decisions
 * in FOUNDING-ARCHITECTURE.md Appendix B (domain name, faculty coordinator,
 * registration platform). Replace before the M7 launch.
 */
export const siteConfig = {
  name: 'GDG on Campus PCE',
  /** Full legal chapter name. Required by the GDG program — do not abbreviate. */
  fullName: 'Google Developer Groups on Campus — Pillai College of Engineering',
  shortName: 'GDG PCE',
  description:
    'The student developer community at Pillai College of Engineering. We run workshops, ' +
    'study jams, and hackathons across web, cloud, AI/ML, Android, and design — open to everyone, ' +
    'no experience required.',
  /** Used for canonical URLs, sitemap, and Open Graph images. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'en_IN',
  /** All event times are rendered in this zone unless the event overrides it. */
  timezone: 'Asia/Kolkata',

  college: {
    name: 'Pillai College of Engineering',
    shortName: 'PCE',
    location: 'New Panvel, Navi Mumbai, Maharashtra, India',
  },

  contact: {
    email: 'gdg@mes.ac.in', // TODO(committee): confirm the official address.
    /** Code of Conduct reports. MUST differ from the general inbox and MUST
     *  be monitored by named people. See CODE_OF_CONDUCT.md. */
    conductEmail: 'gdg-conduct@mes.ac.in',
  },

  socials: {
    instagram: 'https://instagram.com/gdgpce',
    linkedin: 'https://linkedin.com/company/gdgpce',
    x: 'https://x.com/gdgpce',
    youtube: 'https://youtube.com/@gdgpce',
    github: 'https://github.com/The-4Script/gdgpce',
  },

  /** Official GDG chapter page. Registration currently happens here (M1–M5). */
  gdgChapterUrl: 'https://gdg.community.dev/',

  /** Repository — surfaced in the footer. The contributor funnel is a real
   *  user flow (ARCHITECTURE.md §4.3), not an afterthought. */
  repository: 'https://github.com/The-4Script/gdgpce',
} as const;

export type SiteConfig = typeof siteConfig;
