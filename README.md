# emmycodes.xyz

One track. The robot drives it on the home page, and rides it down each project page.

```bash
npm install
npm run dev        # http://localhost:3000, with unfinished stops showing
npm run lint
npm run typecheck
npm run build
```

## Changing things

- **Projects:** `src/content/projects.ts`. Lines in `[square brackets]` and media without a `src` show in development and are hidden on the live site.
- **Email, socials, videos, site address:** `src/content/site.ts`
- **What the road says:** `src/content/road.ts`
- **Drawings:** `src/assets/art`, listed with their alt text in `src/lib/art-names.ts`
- **Colours:** the tokens at the top of `src/app/globals.css`

Set `NEXT_PUBLIC_GOOGLE_VERIFICATION` for Google Search Console. The original mockups are in `design/`.
