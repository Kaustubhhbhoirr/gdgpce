'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

import { useTheme } from '@/components/providers/theme-provider';
import { Button } from '@/components/ui/button';
import { track } from '@/lib/analytics';

/**
 * Theme toggle — a CLIENT LEAF.
 *
 * This is one of only three client components in the site shell. Keeping
 * 'use client' on the smallest possible leaf is the performance strategy
 * (ARCHITECTURE.md §8.4).
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // The server cannot know the user's theme, so the icon would mismatch on
  // hydration. Render a stable placeholder until mounted.
  useEffect(() => setMounted(true), []);

  const isDark = theme === 'dark';

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => {
        toggleTheme();
        track('theme_toggled', { to: isDark ? 'light' : 'dark' });
      }}
      // The icon alone is not a label. Screen readers need this.
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      // Communicates the toggle's state, not just its action.
      aria-pressed={mounted ? isDark : undefined}
    >
      {mounted && isDark ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
    </Button>
  );
}
