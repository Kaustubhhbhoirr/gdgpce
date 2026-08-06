import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * ⚠️  READ THIS BEFORE ADDING A TOKEN TO `@theme` IN tokens.css.
 *
 * tailwind-merge resolves conflicting utilities by keeping the last one. To do
 * that it must know which "class group" each utility belongs to — and it only
 * knows Tailwind's DEFAULT scales, not ours.
 *
 * Our type scale uses semantic names (`text-body`, `text-heading-lg`). Out of
 * the box, tailwind-merge sees `text-body` and assumes it is a text COLOUR,
 * because that is what `text-*` usually means. So this:
 *
 *   cn('bg-accent text-accent-fg', 'text-body')
 *
 * silently dropped `text-accent-fg`, and the Button rendered with no text
 * colour at all — inheriting from <body>, which produced near-white text on a
 * light blue background. It typechecked, linted, built, and looked almost
 * right, which is exactly why it survived review.
 *
 * The `classGroups` below teach tailwind-merge our scale so font-size and
 * text-colour stop colliding.
 *
 * If you add a new semantic `text-*` size token, ADD IT HERE TOO.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      // Our font sizes — otherwise mistaken for text colours.
      'font-size': [
        {
          text: [
            'display-lg',
            'display-sm',
            'heading-lg',
            'heading-md',
            'heading-sm',
            'body-lg',
            'body',
            'body-sm',
            'label',
          ],
        },
      ],
      // Our semantic text colours, so they group with colours rather than sizes.
      'text-color': [
        {
          text: [
            'fg',
            'fg-muted',
            'fg-subtle',
            'fg-inverse',
            'accent',
            'accent-hover',
            'accent-fg',
            'success',
            'warning',
            'danger',
            'info',
          ],
        },
      ],
    },
  },
});

/**
 * Merge Tailwind classes, resolving conflicts in favour of the last value.
 *
 * Every component accepts `className` and merges it LAST via this helper, so a
 * consumer can make a local adjustment without forking the component
 * (ARCHITECTURE.md §8.2, rule 2).
 *
 * @example cn('px-4 py-2', isLarge && 'px-6', className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
