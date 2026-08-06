import { describe, expect, it } from 'vitest';

import { cn } from '@/lib/utils/cn';

describe('cn', () => {
  it('merges plain classes', () => {
    expect(cn('px-4', 'py-2')).toBe('px-4 py-2');
  });

  it('lets a later utility win a genuine conflict', () => {
    expect(cn('px-4', 'px-6')).toBe('px-6');
  });

  it('drops falsy values', () => {
    expect(cn('px-4', false && 'px-6', undefined, null)).toBe('px-4');
  });

  /**
   * REGRESSION — this shipped as a real bug.
   *
   * tailwind-merge only knows Tailwind's default scales. Our type scale uses
   * semantic names (`text-body`), which it mistook for a text COLOUR, so it
   * dropped `text-accent-fg` as a conflict. The Button rendered with no text
   * colour, inheriting near-white from <body> onto a light blue background.
   *
   * Typecheck, lint, and build all passed. Only looking at the rendered page
   * caught it. Hence these tests.
   */
  describe('custom token scales must not collide', () => {
    it('keeps a text colour alongside a font size', () => {
      const result = cn('bg-accent text-accent-fg', 'text-body');
      expect(result).toContain('text-accent-fg');
      expect(result).toContain('text-body');
    });

    it.each([
      ['text-display-lg'],
      ['text-display-sm'],
      ['text-heading-lg'],
      ['text-heading-md'],
      ['text-heading-sm'],
      ['text-body-lg'],
      ['text-body'],
      ['text-body-sm'],
      ['text-label'],
    ])('%s does not clobber a text colour', (size) => {
      expect(cn('text-fg', size)).toContain('text-fg');
    });

    it.each([['text-fg'], ['text-fg-muted'], ['text-fg-subtle'], ['text-accent'], ['text-danger']])(
      '%s does not clobber a font size',
      (colour) => {
        expect(cn('text-body-sm', colour)).toContain('text-body-sm');
      },
    );

    it('still lets one font size override another', () => {
      expect(cn('text-body', 'text-heading-lg')).toBe('text-heading-lg');
    });

    it('still lets one text colour override another', () => {
      expect(cn('text-fg', 'text-accent')).toBe('text-accent');
    });
  });
});
