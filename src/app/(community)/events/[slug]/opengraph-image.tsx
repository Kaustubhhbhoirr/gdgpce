import { ImageResponse } from 'next/og';

import { getEventBySlug } from '@/features/events/lib/get-events';
import { siteConfig } from '@/config/site';
import { OG_IMAGE_SIZE } from '@/lib/constants';

/**
 * Per-event Open Graph card, generated at build time.
 *
 * Without this, an event link shared to WhatsApp — which is how our audience
 * actually shares things — renders as a grey box with no title. With it, the
 * card carries the event name and date (ARCHITECTURE.md §13.2).
 *
 * Runs in the edge runtime with no access to CSS variables, so token values
 * are inlined. Keep them in sync with src/styles/tokens.css.
 */
export const alt = 'Event at GDG on Campus PCE';
export const size = OG_IMAGE_SIZE;
export const contentType = 'image/png';

export default async function EventOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  const title = event?.title ?? siteConfig.name;
  const date = event
    ? new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: event.timezone,
      }).format(new Date(event.startsAt))
    : '';

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#ffffff',
        padding: '72px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ width: 22, height: 22, borderRadius: 999, background: '#4285F4' }} />
          <div style={{ width: 22, height: 22, borderRadius: 999, background: '#EA4335' }} />
          <div style={{ width: 22, height: 22, borderRadius: 999, background: '#FBBC04' }} />
          <div style={{ width: 22, height: 22, borderRadius: 999, background: '#34A853' }} />
        </div>
        <div style={{ fontSize: 26, color: '#6B7280' }}>GDG on Campus · PCE</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div
          style={{
            fontSize: 60,
            fontWeight: 700,
            color: '#0B0F19',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        {date ? <div style={{ fontSize: 34, color: '#1A57D6' }}>{date}</div> : null}
      </div>

      <div style={{ display: 'flex', height: 10, width: '100%' }}>
        <div style={{ flex: 1, background: '#4285F4' }} />
        <div style={{ flex: 1, background: '#EA4335' }} />
        <div style={{ flex: 1, background: '#FBBC04' }} />
        <div style={{ flex: 1, background: '#34A853' }} />
      </div>
    </div>,
    size,
  );
}
