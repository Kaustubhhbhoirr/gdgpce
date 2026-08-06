import { siteConfig } from '@/config/site';

/**
 * JSON-LD structured data.
 *
 * `eventJsonLd` is the single highest-ROI hour of work in this codebase
 * (ARCHITECTURE.md §18.10): it is what puts our workshops into Google's event
 * rich results, and organic search is our best acquisition channel.
 *
 * Emit with:
 *   <script type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd(event)) }} />
 *
 * This is the ONE sanctioned use of dangerouslySetInnerHTML in the codebase:
 * the input is our own build-time content, never user input.
 */

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.fullName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    parentOrganization: { '@type': 'Organization', name: 'Google Developer Groups' },
    location: {
      '@type': 'Place',
      name: siteConfig.college.name,
      address: siteConfig.college.location,
    },
    sameAs: Object.values(siteConfig.socials),
  };
}

interface EventJsonLdInput {
  title: string;
  summary: string;
  slug: string;
  startsAt: string;
  endsAt?: string;
  mode: 'in-person' | 'online' | 'hybrid';
  venueName: string;
  venueAddress?: string;
  cover?: string;
  isFree?: boolean;
}

export function eventJsonLd(event: EventJsonLdInput): JsonLd {
  const attendanceMode = {
    'in-person': 'https://schema.org/OfflineEventAttendanceMode',
    online: 'https://schema.org/OnlineEventAttendanceMode',
    hybrid: 'https://schema.org/MixedEventAttendanceMode',
  }[event.mode];

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.summary,
    url: new URL(`/events/${event.slug}`, siteConfig.url).toString(),
    startDate: event.startsAt,
    ...(event.endsAt ? { endDate: event.endsAt } : {}),
    eventAttendanceMode: attendanceMode,
    eventStatus: 'https://schema.org/EventScheduled',
    location:
      event.mode === 'online'
        ? { '@type': 'VirtualLocation', url: siteConfig.url }
        : {
            '@type': 'Place',
            name: event.venueName,
            address: event.venueAddress ?? siteConfig.college.location,
          },
    organizer: { '@type': 'Organization', name: siteConfig.fullName, url: siteConfig.url },
    ...(event.cover ? { image: [new URL(event.cover, siteConfig.url).toString()] } : {}),
    ...(event.isFree !== false
      ? {
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: new URL(`/events/${event.slug}`, siteConfig.url).toString(),
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(trail: Array<{ name: string; path: string }>): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, siteConfig.url).toString(),
    })),
  };
}

export function faqJsonLd(faqs: Array<{ question: string; answer: string }>): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
