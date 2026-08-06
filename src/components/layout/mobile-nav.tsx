'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { primaryCta, primaryNav, visibleItems } from '@/config/navigation';
import { track } from '@/lib/analytics';

/**
 * Mobile navigation — a full-screen sheet, not a cramped dropdown
 * (ARCHITECTURE.md §3.1).
 *
 * Built on Radix Dialog specifically so we get, correctly and for free:
 *   • focus trapped inside the sheet while open
 *   • Esc to close
 *   • focus restored to the trigger on close
 *   • body scroll lock
 *   • correct aria-modal / role semantics
 *
 * Hand-rolling these is the single most common source of keyboard-navigation
 * bugs, which is exactly why the architecture mandates Radix (§6.11).
 *
 * The "Join" CTA is pinned at the BOTTOM, where the thumb rests.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const items = visibleItems(primaryNav);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu aria-hidden="true" />
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="bg-ink-950/40 fixed inset-0 z-50 backdrop-blur-sm md:hidden" />
        <Dialog.Content
          className="bg-surface fixed inset-0 z-50 flex flex-col md:hidden"
          aria-describedby={undefined}
        >
          <div className="border-border flex items-center justify-between border-b px-5 py-4">
            <Dialog.Title className="font-display text-heading-sm font-semibold">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="flex flex-col gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setOpen(false);
                      track('nav_item_clicked', { label: item.label, surface: 'mobile' });
                    }}
                    // Generous touch target — comfortably above the 44px minimum.
                    className="text-heading-sm text-fg duration-fast hover:bg-ink-100 flex min-h-14 items-center rounded-md px-3 font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Pinned to the thumb zone. */}
          <div className="border-border border-t px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <Button asChild size="lg" className="w-full">
              <Link
                href={primaryCta.href}
                onClick={() => {
                  setOpen(false);
                  track('join_cta_clicked', { surface: 'mobile-nav' });
                }}
              >
                {primaryCta.label}
              </Link>
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
