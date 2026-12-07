# Grenadier Engineering

Public technical-reference site for INEOS Grenadier enthusiasts — multiplex / UDS architecture guides, towing, audio, and related research notes.

This repo is the **information-sharing** site only. Product and hardware work for e61 Labs lives in separate repositories and is not part of this project.

Production: [grenadier-ten.vercel.app](https://grenadier-ten.vercel.app) · Trunk: `master`

## Stack

- **Next.js** App Router + TypeScript + Tailwind
- One route per section. Shared chrome lives in `components/portal/`. Section copy is in `components/portal/markup/`. Typed tables live in `lib/portal/`.
- Research notes stay as static files under `public/research/` and `public/docs/`.

## Where to edit

| Section | Route | Edit |
|---------|-------|------|
| Architecture | `/` and `/architecture` | `components/portal/markup/architecture-intro.tsx`, `bus-schematic.tsx`, `architecture-wiring.tsx`, plus `components/portal/bus-explorer.tsx` and `ecu-registry.tsx` |
| Heritage | `/heritage` | `components/portal/markup/heritage-section.tsx` |
| UDS | `/uds` | `components/portal/markup/uds-intro.tsx`, `components/portal/flash-stepper.tsx`, `lib/portal/flash-steps.ts` |
| Tools | `/tools` | `components/portal/markup/tools-section.tsx` |
| Towing | `/towing` | `components/portal/tow-lab.tsx`, `orgg-diy-panel.tsx`, `bom-builder.tsx`, `markup/tow-schematic.tsx`, `markup/towing-*.tsx`, `lib/portal/bom.ts`, `lib/portal/orgg-diy.ts` |
| Audio | `/audio` | `components/portal/markup/audio-section.tsx` |
| Sources | `/references` | `components/portal/references-browser.tsx`, `lib/portal/references.ts` |
| ECU / bus / DID data | search and architecture tools | `lib/portal/ecus.ts`, `buses.ts`, `uds-sim.ts`, `search.ts` |
| Shared look | every page | `app/site.css`, `components/portal/portal-chrome.tsx` |

The towing schematic and audio signal diagrams scale to the panel width. On a narrow screen, use **Enlarge diagram** (or tap the figure) to open a pannable view. There is no horizontal scrollbar on those diagrams.

## Local run

```bash
npm install
npm run dev
```

Home: [http://localhost:3000/](http://localhost:3000/). Vercel preview builds are disabled on this project; check changes with `npm run dev` or `npm run build`.

## Route map

| Path | Notes |
|------|--------|
| `/`, `/architecture` | Architecture, including the hero |
| `/heritage`, `/uds`, `/tools`, `/towing`, `/audio`, `/references` | Section pages. The nav highlights the active section |
| `/?tab=<name>`, `/index.html?tab=<name>` | Redirect to the matching section. `section` is kept for audio deep links |
| `/guides`, `/guides/<slug>` | Redirect to the section routes |
| `/audio.html` | Redirects to `/audio`, keeping a `#audio-…` hash |
| `/studio`, `/tow-isolate-pro.html` | Redirect to `/` |
| `/research/*`, `/docs/*` | Static research notes |
| `/llms.txt` | Small index for agents. Fetch one linked file |
| `/index.md`, `/architecture.md`, `/heritage.md`, `/uds.md`, `/tools.md`, `/towing.md`, `/audio.md`, `/references.md` | Markdown for that section. `Accept: text/markdown` on the HTML URL returns the same note |
| `/data/*.json`, `/data/search?q=` | Record catalogs and search. Listed from `/llms.txt` |

## Contributing

Corrections are welcome, especially when they come with a source. Open an issue or a pull request against `master`. For a factual change, link the public source you checked (a datasheet, a forum thread, or a measurement on the vehicle) and update `public/research/citations.md` when you add a reference. Do not submit dealer-only documents, OEM wiring drawings, or other material you do not have the right to share.

Run `npm run lint` and `npm run build` before opening a pull request.

## Disclaimer

This is an independent Filbey & Associates / e61 Labs reference. It is not affiliated with, endorsed by, or sponsored by INEOS Automotive. INEOS, Grenadier, and other product and company names are trademarks of their respective owners and are used here only to identify the vehicle and parts being described.

The wiring, diagnostic, and flashing information is compiled from community and public sources and may be incomplete or wrong for your vehicle. Working on vehicle electrical systems and ECUs can damage the vehicle, void warranties, or create safety hazards. Verify everything on your own vehicle and use it at your own risk.

## License

The code in this repository is released under the [MIT License](LICENSE). Third-party material that is linked or cited, such as upstream wiring diagrams, videos, and vendor documents, stays under its owners' terms.
