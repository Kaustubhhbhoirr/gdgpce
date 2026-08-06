import Link from 'next/link';

import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils/cn';

/**
 * Wordmark.
 *
 * TODO(@gdgpce/design-system, M4): replace the four dots with the official GDG
 * on Campus chapter lockup once the brand kit is confirmed (FOUNDING-
 * ARCHITECTURE.md Appendix B, question 2). Until then this is a legally clean
 * placeholder that still reads as GDG.
 *
 * The four dots use the RAW brand colours deliberately — they are decorative
 * shapes, not text, which is the only sanctioned use (ARCHITECTURE.md §6.2).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-2.5 rounded-md', className)}
      aria-label={`${siteConfig.fullName} — home`}
    >
      <span aria-hidden="true" className="flex items-center gap-1">
        <span className="bg-gdg-blue size-2.5 rounded-full" />
        <span className="bg-gdg-red size-2.5 rounded-full" />
        <span className="bg-gdg-yellow size-2.5 rounded-full" />
        <span className="bg-gdg-green size-2.5 rounded-full" />
      </span>
      <span className="font-display text-heading-sm text-fg font-semibold tracking-tight">
        GDG<span className="text-fg-subtle"> on Campus</span> PCE
      </span>
    </Link>
  );
}
