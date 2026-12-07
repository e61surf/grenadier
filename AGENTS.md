# Grenadier info site

Public enthusiast technical-reference only. Do not reintroduce Studio, Clerk, or hardware design trees here — those live in separate private repositories.

The site is an App Router reference, not a single `public/index.html`. Edit one section at a time:

- Shared header, search, and footer: `components/portal/portal-chrome.tsx`
- Shared CSS: `app/site.css`
- Section copy: `components/portal/markup/<section>.tsx`
- Interactive tools (bus map, ECU/UDS builder, flashing steps, tow modes, BOM, sources): `components/portal/*.tsx`
- Tables and search records: `lib/portal/`
- Agent index, JSON catalogs, and markdown notes: `lib/agent/` (`/llms.txt`, `/data/*.json`, `/<section>.md`)
- Routes: `app/<section>/page.tsx` (`/` and `/architecture` both render the architecture view)
- Legacy `?tab=` and `/guides/<slug>` redirects: `proxy.ts` and `next.config.ts`

Do not add auth, Studio, or Tow-Isolate product UI. Wiring diagrams in Towing and Audio should scale to the panel (`components/portal/diagram-frame.tsx`) instead of a fixed-width horizontal scroller.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
