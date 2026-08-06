import { z } from 'zod';

/**
 * Environment validation.
 *
 * Validate external data at the boundary (ARCHITECTURE.md §11.1). A missing or
 * malformed variable fails the BUILD, loudly and immediately — never
 * `process.env.FOO!` scattered through the codebase, which fails at 2am in
 * production instead.
 */
const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default('http://localhost:3000'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
});

const parsed = envSchema.safeParse({
  // Next.js inlines NEXT_PUBLIC_* at build time only for statically analysable
  // property access, so these must be written out literally.
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NODE_ENV: process.env.NODE_ENV,
});

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue) => `  • ${issue.path.join('.')}: ${issue.message}`)
    .join('\n');
  throw new Error(`Invalid environment variables:\n${issues}\n\nSee .env.example.`);
}

export const env = parsed.data;
