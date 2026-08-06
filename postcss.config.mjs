/**
 * Tailwind CSS v4 is configured CSS-first via `@theme` in `src/styles/tokens.css`.
 * There is intentionally no `tailwind.config.ts` — v4 reads the theme from CSS.
 */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
