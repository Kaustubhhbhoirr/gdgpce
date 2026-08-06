import { describe, expect, it } from 'vitest';

import { slugify } from '@/lib/utils/slugify';

describe('slugify', () => {
  it('lowercases and hyphenates', () => {
    expect(slugify('Flutter Forward 2026')).toBe('flutter-forward-2026');
  });

  it('strips punctuation', () => {
    expect(slugify('Build with AI: A Hands-on Workshop!')).toBe(
      'build-with-ai-a-hands-on-workshop',
    );
  });

  it('collapses repeated separators', () => {
    expect(slugify('Cloud   Study __ Jam')).toBe('cloud-study-jam');
  });

  it('trims leading and trailing hyphens', () => {
    expect(slugify('  --Intro to Gemini--  ')).toBe('intro-to-gemini');
  });

  it('strips diacritics rather than dropping the character', () => {
    expect(slugify('Café Session')).toBe('cafe-session');
  });
});
