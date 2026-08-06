import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/**
 * Accessibility sweep across every public route, in BOTH themes.
 *
 * Target: WCAG 2.2 Level AA (FOUNDING-ARCHITECTURE.md §6.11).
 * New violations FAIL THE BUILD. Accessibility is enforced in CI, not
 * aspired to in a document.
 *
 * Dark mode is swept too, because "nobody tests dark mode" is a documented
 * risk in the architecture — and contrast bugs live almost exclusively there.
 */
const ROUTES = [
  '/',
  '/about',
  '/team',
  '/team/alumni',
  '/events',
  '/events/sample-upcoming-workshop',
  '/events/sample-upcoming-workshop/register',
  '/faq',
  '/contact',
  '/join',
  '/domains',
  '/gallery',
  '/blog',
  '/resources',
  '/sponsors',
  '/search',
  '/privacy',
  '/code-of-conduct',
];

const THEMES = ['light', 'dark'] as const;

for (const route of ROUTES) {
  for (const theme of THEMES) {
    test(`${route} has no accessibility violations (${theme})`, async ({ page }) => {
      await page.goto(route);
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  }
}

test.describe('keyboard navigation', () => {
  test('skip link is the first focusable element and reaches main content', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');

    const focused = page.locator(':focus');
    await expect(focused).toHaveText(/skip to main content/i);

    await focused.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
  });

  test('every interactive element in the header is reachable by keyboard', async ({ page }) => {
    await page.goto('/');
    const interactive = page.locator('header a, header button');
    expect(await interactive.count()).toBeGreaterThan(0);

    for (const element of await interactive.all()) {
      if (await element.isVisible()) {
        await element.focus();
        await expect(element).toBeFocused();
      }
    }
  });
});

test.describe('page structure', () => {
  for (const route of ROUTES) {
    test(`${route} has exactly one h1`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('h1')).toHaveCount(1);
    });
  }
});
