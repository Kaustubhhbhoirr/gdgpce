import { cn } from '@/lib/utils/cn';

/**
 * Skip-to-content link.
 *
 * MUST be the first focusable element in the document (ARCHITECTURE.md §6.11).
 * Keyboard and screen-reader users otherwise have to tab through the entire
 * navigation on every single page.
 *
 * Visually hidden until focused — then it becomes clearly visible. It must
 * never be `display: none`, which would remove it from the tab order entirely.
 */
export function SkipLink({ href = '#main-content' }: { href?: string }) {
  return (
    <a
      href={href}
      className={cn(
        'sr-only',
        'focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-100',
        'focus-visible:bg-accent focus-visible:rounded-md focus-visible:px-5 focus-visible:py-3',
        'focus-visible:text-accent-fg focus-visible:shadow-lg',
      )}
    >
      Skip to main content
    </a>
  );
}
