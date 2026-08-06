import type { z } from 'zod';

import { domainSchema, parseCollection } from '@/content/schemas';

/**
 * Technical domains — answers a first-year's second question ("what would I
 * actually learn?") and gives each technical lead a surface they own.
 *
 * `icon` is a Lucide icon name (see components/ui/icon.tsx for the contract).
 *
 * @owner @gdgpce/content-team + domain leads
 * @milestone M4 — add real blurbs and named leads, then flip flags.domains.
 */
const rawDomains: Array<z.input<typeof domainSchema>> = [
  {
    slug: 'web',
    name: 'Web',
    blurb: 'TODO: modern web development — frameworks, performance, and shipping real projects.',
    icon: 'Globe',
  },
  {
    slug: 'cloud',
    name: 'Cloud',
    blurb: 'TODO: Google Cloud fundamentals, deployment, and study jams.',
    icon: 'Cloud',
  },
  {
    slug: 'ai-ml',
    name: 'AI / ML',
    blurb: 'TODO: practical machine learning and building with Gemini.',
    icon: 'Sparkles',
  },
  {
    slug: 'android',
    name: 'Android',
    blurb: 'TODO: Android and Flutter app development from first principles.',
    icon: 'Smartphone',
  },
  {
    slug: 'design',
    name: 'Design',
    blurb: 'TODO: product thinking, UI/UX, and design systems.',
    icon: 'PenTool',
  },
];

export const domains = parseCollection(domainSchema, rawDomains, 'domains');
