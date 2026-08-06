import Link from 'next/link';

import { primaryNav, visibleItems } from '@/config/navigation';

/**
 * Desktop navigation — a Server Component. No JavaScript ships for this.
 *
 * Active-link highlighting deliberately omitted: it requires usePathname(),
 * which would make the whole nav a client component to style one link.
 * TODO(@gdgpce/design-system, M4): add it as a small client leaf if the team
 * decides the affordance is worth the bundle cost.
 */
export function DesktopNav() {
  return (
    <nav aria-label="Primary" className="hidden md:block">
      <ul className="flex items-center gap-1">
        {visibleItems(primaryNav).map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-body-sm text-fg-muted duration-fast hover:bg-ink-100 hover:text-fg rounded-md px-3 py-2 font-medium transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
