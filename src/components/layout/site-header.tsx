import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { DesktopNav } from '@/components/layout/desktop-nav';
import { Logo } from '@/components/layout/logo';
import { MobileNav } from '@/components/layout/mobile-nav';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Button } from '@/components/ui/button';
import { primaryCta } from '@/config/navigation';

/**
 * Site header — a Server Component shell containing two client leaves
 * (MobileNav, ThemeToggle). The nav links themselves ship zero JavaScript.
 *
 * The four-colour hairline underneath is our signature motif
 * (ARCHITECTURE.md §6.2): reads as GDG instantly, costs nothing, and never
 * touches text contrast.
 */
export function SiteHeader() {
  return (
    <header className="border-border bg-surface/85 sticky top-0 z-40 w-full border-b backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />

          <div className="flex items-center gap-2">
            <DesktopNav />
            <ThemeToggle />

            {/* Primary CTA — a button, not a nav link. One unmistakable
                primary action per viewport. */}
            <Button asChild className="hidden md:inline-flex">
              <Link href={primaryCta.href}>{primaryCta.label}</Link>
            </Button>

            <MobileNav />
          </div>
        </div>
      </Container>

      <div aria-hidden="true" className="gdg-hairline h-[3px] w-full" />
    </header>
  );
}
