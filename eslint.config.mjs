import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { FlatCompat } from '@eslint/eslintrc';
import boundaries from 'eslint-plugin-boundaries';
import prettier from 'eslint-config-prettier';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({ baseDirectory: __dirname });

/**
 * ESLint flat config.
 *
 * Philosophy (ARCHITECTURE.md §11.5): automate every rule that can be automated.
 * Human review time is the scarcest resource on a volunteer team — spend it on
 * architecture and UX, never on formatting or import order.
 */
const config = [
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'coverage/**',
      'playwright-report/**',
      'test-results/**',
      'next-env.d.ts',
    ],
  },

  ...compat.extends('next/core-web-vitals', 'next/typescript'),

  /* ------------------------------------------------------------------ *
   * Layer boundaries — ARCHITECTURE.md §7.4
   *
   * Dependencies point ONE WAY ONLY:
   *   app → features → components → lib/config
   *
   * `components/` may never import from `features/` or `content/`.
   * Violating this is what turns a component library into spaghetti.
   * ------------------------------------------------------------------ */
  {
    plugins: { boundaries },
    settings: {
      'boundaries/include': ['src/**/*.{ts,tsx}'],
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app/**' },
        { type: 'features', pattern: 'src/features/**' },
        { type: 'components', pattern: 'src/components/**' },
        { type: 'content', pattern: 'src/content/**' },
        { type: 'lib', pattern: 'src/lib/**' },
        { type: 'config', pattern: 'src/config/**' },
        { type: 'hooks', pattern: 'src/hooks/**' },
        { type: 'styles', pattern: 'src/styles/**' },
        { type: 'types', pattern: 'src/types/**' },
      ],
    },
    rules: {
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              from: 'app',
              allow: ['features', 'components', 'lib', 'config', 'hooks', 'styles', 'types'],
            },
            {
              from: 'features',
              allow: ['features', 'components', 'lib', 'config', 'hooks', 'content', 'types'],
            },
            // Generic by construction. No domain knowledge, ever.
            { from: 'components', allow: ['components', 'lib', 'config', 'hooks', 'types'] },
            { from: 'lib', allow: ['lib', 'config', 'types'] },
            { from: 'hooks', allow: ['lib', 'hooks', 'types'] },
            { from: 'config', allow: ['config', 'types'] },
            { from: 'content', allow: ['content', 'lib', 'types'] },
          ],
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * Hard bans — ARCHITECTURE.md §11.3
   * ------------------------------------------------------------------ */
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-ignore': true, 'ts-expect-error': 'allow-with-description' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],

      // Content must be read through the data-access seam so M6 can swap the
      // storage layer without touching a single page. Enforce the seam with
      // lint, not with hope. See ARCHITECTURE.md §17.3.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              // Bans the DATA modules. `@/content/schemas` is deliberately NOT
              // listed: types and Zod schemas are the shared contract, and
              // components legitimately need `import type { Event }`. What must
              // go through the seam is the data itself.
              group: [
                '@/content/events*',
                '@/content/team*',
                '@/content/faq*',
                '@/content/domains*',
                '@/content/sponsors*',
              ],
              message:
                'Import content DATA only from a feature data-access layer (features/*/lib/get-*.ts). Types from @/content/schemas are fine. See ARCHITECTURE.md §17.1.',
            },
            {
              group: ['../../*'],
              message:
                'Use the @/ alias for imports crossing a folder boundary. Relative paths are only allowed inside one feature.',
            },
          ],
        },
      ],

      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'prefer-const': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ExportDefaultDeclaration',
          message:
            'Named exports only. Default exports rename freely across files and break refactoring tools. Next.js route files are exempt (see overrides).',
        },
      ],
    },
  },

  /* Next.js requires default exports for these framework files. */
  {
    files: [
      'src/app/**/page.tsx',
      'src/app/**/layout.tsx',
      'src/app/**/error.tsx',
      'src/app/**/global-error.tsx',
      'src/app/**/loading.tsx',
      'src/app/**/not-found.tsx',
      'src/app/**/template.tsx',
      'src/app/**/opengraph-image.tsx',
      'src/app/**/default.tsx',
      'src/app/sitemap.ts',
      'src/app/robots.ts',
    ],
    rules: { 'no-restricted-syntax': 'off' },
  },

  /* The data-access layer is the ONLY place allowed to read content directly. */
  {
    files: ['src/features/*/lib/**/*.ts', 'src/content/**/*.ts'],
    rules: { 'no-restricted-imports': 'off' },
  },

  /* Tests may be pragmatic. */
  {
    files: ['**/*.test.ts', '**/*.test.tsx', 'tests/**/*.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      'no-restricted-syntax': 'off',
    },
  },

  // Must be last: turns off every rule that would fight Prettier.
  prettier,
];

export default config;
