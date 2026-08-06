# The App Router in ten minutes

The one concept that trips people up on this project. Read this before your first component.

## Server Components are the default

Every component here runs **on the server at build time** unless you say otherwise. It renders to
HTML, and **none of its JavaScript is sent to the browser.**

That is why our homepage ships 106 kB instead of 400 kB.

```tsx
// Server Component (the default — no directive needed)
export async function EventList() {
  const events = await getUpcomingEvents(); // can be async
  return (
    <ul>
      {events.map((e) => (
        <li key={e.slug}>{e.title}</li>
      ))}
    </ul>
  );
}
```

Server Components **can**: be `async`, read files, call databases, use secrets.
Server Components **cannot**: use `useState`, `useEffect`, `onClick`, or any browser API.

## `'use client'` — and the mistake everyone makes

Add `'use client'` at the top of a file when you need interactivity:

```tsx
'use client';
export function ThemeToggle() {
  const { toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>Toggle</button>;
}
```

### The mistake

`'use client'` is **contagious downward**. Everything a client component imports becomes client
code too.

```
❌ WRONG                          ✅ RIGHT
page.tsx  'use client'            page.tsx           (server)
 └─ Hero                           ├─ Hero           (server)
 └─ EventList                      ├─ EventList      (server)
 └─ ThemeToggle                    └─ ThemeToggle    'use client'

Ships: the entire page             Ships: one button
```

> **The rule: `'use client'` goes on the smallest possible leaf.**
> Never on a `page.tsx`. Never on a `layout.tsx`.

If a page needs one interactive button, make _the button_ a client component — not the page.

### How to check

```bash
npm run build
```

Look at the "First Load JS" column. Our budget is **120 kB**. If your PR pushes a route past that,
something got marked `'use client'` that shouldn't have been.

## Passing data across the boundary

A Server Component can render a Client Component and pass it props — but those props must be
serializable (strings, numbers, arrays, plain objects). **You cannot pass a function.**

```tsx
// Server Component
export async function EventsSection() {
  const events = await getUpcomingEvents(); // fetched on the server
  return <EventFilters events={events} />; // ✅ plain data crosses fine
}
```

This is the pattern to reach for: **fetch on the server, pass data down to a small interactive
leaf.**

## Routing is the filesystem

```
app/(marketing)/about/page.tsx   →  /about
app/(community)/events/page.tsx  →  /events
app/(community)/events/[slug]/page.tsx  →  /events/anything
```

**Route groups** — folders in `(parentheses)` — add **nothing** to the URL. `(marketing)/about`
serves `/about`, not `/marketing/about`. They exist to give sections different layouts and different
owners.

Special filenames:

| File                  | Purpose                                     |
| --------------------- | ------------------------------------------- |
| `page.tsx`            | The route itself                            |
| `layout.tsx`          | Wraps this route and everything under it    |
| `loading.tsx`         | Shown while the page loads                  |
| `error.tsx`           | Shown if it throws (must be `'use client'`) |
| `not-found.tsx`       | Shown for `notFound()`                      |
| `opengraph-image.tsx` | Generates the social share card             |

**Adding a page means creating a file.** Nobody edits a shared route table, so nobody gets a merge
conflict. That property is a large part of why we chose this framework.

## `params` and `searchParams` are Promises

In Next.js 15 these are async. Always `await` them:

```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // ← don't forget this
}
```

## Common errors, decoded

| Error                                                      | Cause                                                                                                                       |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| "You're importing a component that needs useState"         | A Server Component imported a hook. Add `'use client'` to the leaf, not the page.                                           |
| "Functions cannot be passed directly to Client Components" | You passed a callback across the boundary. Move the handler inside the client component.                                    |
| "Unknown identifier at revalidate"                         | `export const revalidate` must be a literal number, not an imported constant.                                               |
| Hydration mismatch                                         | Server and client rendered different HTML — usually `Date.now()`, `Math.random()`, or reading `localStorage` during render. |

## Further reading

- [Next.js: Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- `src/app/layout.tsx` in this repo — a real example of the server shell + client leaf pattern
