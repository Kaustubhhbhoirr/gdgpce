'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils/cn';

/**
 * Event filters.
 *
 * A client component ONLY because it writes to the URL. It holds no state of
 * its own — the URL IS the state (ARCHITECTURE.md §9.2). Read that section
 * before "simplifying" this to useState; the current shape is deliberate.
 *
 * Rendered as links-shaped-as-buttons so the filtered views are crawlable and
 * work without JavaScript.
 *
 * TODO(@gdgpce/events-pod, M4): source options from the content layer rather
 * than hard-coding, and adopt `nuqs` if the filter count passes four
 * (ARCHITECTURE.md §9.3).
 */
const MODES = [
  { value: 'in-person', label: 'In person' },
  { value: 'online', label: 'Online' },
  { value: 'hybrid', label: 'Hybrid' },
] as const;

export function EventFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeMode = searchParams.get('mode');

  function applyMode(mode: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (mode === null || mode === activeMode) {
      params.delete('mode');
    } else {
      params.set('mode', mode);
    }
    track('event_filter_applied', { mode: mode ?? 'all' });
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div
      role="group"
      aria-label="Filter events by format"
      className="flex flex-wrap items-center gap-2"
    >
      <Button
        variant={activeMode === null ? 'primary' : 'outline'}
        size="sm"
        aria-pressed={activeMode === null}
        onClick={() => applyMode(null)}
      >
        All
      </Button>

      {MODES.map((mode) => {
        const isActive = activeMode === mode.value;
        return (
          <Button
            key={mode.value}
            variant={isActive ? 'primary' : 'outline'}
            size="sm"
            aria-pressed={isActive}
            onClick={() => applyMode(mode.value)}
            className={cn(isActive && 'font-semibold')}
          >
            {mode.label}
          </Button>
        );
      })}
    </div>
  );
}
