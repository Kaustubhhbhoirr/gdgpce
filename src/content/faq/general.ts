import type { z } from 'zod';

import { faqSchema, parseCollection } from '@/content/schemas';

/**
 * FAQs. These answer the questions our personas actually arrive with
 * (ARCHITECTURE.md §1) — especially "is this for me if I can't code yet?"
 *
 * @owner @gdgpce/content-team
 * @milestone M4 — review and expand with questions asked in the group chat.
 */
const rawFaqs: Array<z.input<typeof faqSchema>> = [
  {
    question: 'Do I need to know how to code to join?',
    answer:
      'No. Most of our members started with no experience. We run beginner-friendly sessions ' +
      'every semester, and there are non-code roles in design, content, and event operations.',
    category: 'membership',
    order: 1,
  },
  {
    question: 'Is there a membership fee?',
    answer: 'No. Joining the community and attending our events is free.',
    category: 'membership',
    order: 2,
  },
  {
    question: 'Which year students can join?',
    answer:
      'All years are welcome. First-years are especially encouraged — you get the most out of ' +
      'the community when you have time to grow with it.',
    category: 'membership',
    order: 3,
  },
  {
    question: 'How do I register for an event?',
    answer:
      'Every event page has a registration link. Registration is free and usually closes a day ' +
      'before the event or when we reach venue capacity.',
    category: 'events',
    order: 4,
  },
  {
    question: 'Can I contribute to this website?',
    answer:
      'Yes — it is open source. Read CONTRIBUTING.md in the repository and look for issues ' +
      'labelled "good first issue".',
    category: 'contributing',
    order: 5,
  },
];

export const faqs = parseCollection(faqSchema, rawFaqs, 'faq');
