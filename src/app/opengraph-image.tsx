import { ImageResponse } from 'next/og';

import { siteConfig } from '@/config/site';
import { OG_IMAGE_SIZE } from '@/lib/constants';

/**
 * Default Open Graph card, generated at build time.
 *
 * Links shared to WhatsApp and Instagram render with a real card rather than a
 * grey box — which matters because that is how our audience actually shares
 * things (ARCHITECTURE.md §13.2).
 *
 * Note: this runs in the edge runtime with no access to our CSS variables, so
 * token values are inlined here by necessity. Keep them in sync with
 * src/styles/tokens.css.
 */
export const alt = siteConfig.fullName;
export const size = OG_IMAGE_SIZE;
export const contentType = 'image/png';

export default function OpengraphImage() {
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
      <div style={{ display: 'flex', gap: '14px' }}>
        <div style={{ width: 28, height: 28, borderRadius: 999, background: '#4285F4' }} />
        <div style={{ width: 28, height: 28, borderRadius: 999, background: '#EA4335' }} />
        <div style={{ width: 28, height: 28, borderRadius: 999, background: '#FBBC04' }} />
        <div style={{ width: 28, height: 28, borderRadius: 999, background: '#34A853' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ fontSize: 64, fontWeight: 700, color: '#0B0F19', letterSpacing: '-0.03em' }}>
          GDG on Campus
        </div>
        <div style={{ fontSize: 44, fontWeight: 600, color: '#333B4D' }}>
          Pillai College of Engineering
        </div>
        <div style={{ fontSize: 26, color: '#6B7280' }}>
          Workshops · Study jams · Hackathons — open to everyone
        </div>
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
