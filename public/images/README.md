# `public/images/`

| Folder    | Contents                                                                             |
| --------- | ------------------------------------------------------------------------------------ |
| `events/` | Event cover images and galleries                                                     |
| `team/`   | Member photos                                                                        |
| `brand/`  | Logos and brand assets                                                               |
| `og/`     | Static Open Graph images (most are generated — see `src/app/**/opengraph-image.tsx`) |

## Rules

1. **Nothing over 500 KB.** CI fails the build on oversized raw assets. A 4 MB DSLR JPEG committed
   here is the single most common way a fast site becomes a slow one.
2. **Always load through `next/image`.** Never a bare `<img>` — ESLint blocks it. `next/image`
   handles AVIF/WebP conversion, sizing, and lazy loading.
3. **Always set explicit `width` and `height`** so the browser reserves space. Our CLS budget is
   < 0.1 and images are the usual cause of blowing it.
4. **Name files by slug:** `events/flutter-forward-2026-cover.jpg`, `team/asha-nair.jpg`.
5. **Compress before committing.** Squoosh or `sharp`. Target under 200 KB for a full-width cover.
6. **Photo consent:** do not commit identifiable photographs of students until the written consent
   policy exists (FOUNDING-ARCHITECTURE.md Appendix B, question 5).
