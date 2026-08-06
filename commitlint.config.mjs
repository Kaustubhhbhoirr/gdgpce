/**
 * Conventional Commits — ARCHITECTURE.md §11.4.
 *
 * This is not bureaucracy. It generates the changelog, makes `git log` readable,
 * and teaches a habit every professional repository expects.
 *
 *   feat(events): add domain filter to events index
 *   fix(header): correct mobile nav focus trap on Safari
 */
const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'chore', 'ci', 'revert'],
    ],
    'scope-enum': [
      2,
      'always',
      [
        'home',
        'events',
        'team',
        'faq',
        'contact',
        'join',
        'about',
        'ui',
        'layout',
        'motion',
        'content',
        'seo',
        'a11y',
        'tokens',
        'config',
        'ci',
        'deps',
        'docs',
        'architecture',
        'release',
      ],
    ],
    'scope-empty': [1, 'never'],
    'subject-case': [2, 'always', 'lower-case'],
    'header-max-length': [2, 'always', 100],
  },
};

export default config;
