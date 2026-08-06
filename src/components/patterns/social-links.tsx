import { Github, Instagram, Linkedin, Youtube } from 'lucide-react';
import type { ComponentType } from 'react';

import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils/cn';

/**
 * Social links.
 *
 * Each link is icon-only, so each carries an `sr-only` label — an icon is
 * never an accessible name (ARCHITECTURE.md §6.9).
 */
const links: Array<{ label: string; href: string; Icon: ComponentType<{ className?: string }> }> = [
  { label: 'Instagram', href: siteConfig.socials.instagram, Icon: Instagram },
  { label: 'LinkedIn', href: siteConfig.socials.linkedin, Icon: Linkedin },
  { label: 'YouTube', href: siteConfig.socials.youtube, Icon: Youtube },
  { label: 'GitHub', href: siteConfig.socials.github, Icon: Github },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex items-center gap-1', className)}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg-subtle duration-fast hover:bg-ink-100 hover:text-fg inline-flex size-11 items-center justify-center rounded-md transition-colors"
          >
            <Icon className="size-5" aria-hidden="true" />
            <span className="sr-only">{label} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
