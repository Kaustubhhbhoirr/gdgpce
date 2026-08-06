import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { SocialLinks } from '@/components/patterns/social-links';
import { footerNav, visibleItems } from '@/config/navigation';
import { siteConfig } from '@/config/site';

/**
 * Site footer.
 *
 * This is where a visitor who landed cold on an event page ends up. Treat it
 * as a second homepage, not as legal exhaust (ARCHITECTURE.md §3.2).
 */
export function SiteFooter() {
  return (
    <footer className="border-border bg-surface-subtle border-t">
      <Container>
        <div className="grid grid-cols-2 gap-8 py-14 md:grid-cols-4 lg:py-16">
          {footerNav.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="text-label text-fg-subtle tracking-wider uppercase">
                {section.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {visibleItems(section.items).map((item) => (
                  <li key={`${section.title}-${item.href}`}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-body-sm text-fg-muted duration-fast hover:text-accent transition-colors"
                      >
                        {item.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-body-sm text-fg-muted duration-fast hover:text-accent transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-border flex flex-col gap-6 border-t py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-body-sm text-fg font-medium">{siteConfig.fullName}</p>
            <p className="text-body-sm text-fg-subtle">
              {siteConfig.college.location} · © {new Date().getFullYear()}
            </p>
            {/* Required attribution. Do not remove — see ARCHITECTURE.md §1.7. */}
            <p className="text-body-sm text-fg-subtle max-w-prose">
              Google Developer Groups on Campus is a Google program. Google and the Google logo are
              trademarks of Google LLC. This site is built and maintained by students and is not an
              official Google product.
            </p>
          </div>

          <SocialLinks />
        </div>
      </Container>
    </footer>
  );
}
