# Research library

Local reference library for validating and enriching the Grenadier Technical Reference portal (`index.html`).

**Constraints:** Independent aftermarket guide — no dealer-only scrapes presented as owned content; no INEOS brand assets; cite grassroots/open sources. See Project Context in the Agent Store.

## Layout

| Path | Purpose |
|---|---|
| `claims-register.md` | Every factual claim on the portal + location, wording, cited support, status |
| `citations.md` | Every external URL / named reference (Sources registry + inline/BOM use) |
| `osint-findings.md` | Wave 2 OSINT merged; Wave 3 validation cross-links |
| `sources/` | One markdown note per major cited source (provenance, license, what it supports) |
| `audio/` | DIY audio upgrade paths — factory OSINT, L1–L3 packages, tap-point matrix (portal: Audio tab · `index.html?tab=audio` / `audio.html` shim) |
| `media/` | Install-visual media catalogs (towing + audio) — link-out candidates only; portal sections `#tow-install-visuals` / `#audio-install-visuals` |

Related (sibling dirs):

| Path | Purpose |
|---|---|
| `../diagrams/` | Wiring-diagram provenance + integration notes; `wiring/` for vendored/linked assets |
| `../vendor/` | Optional clones of upstream repos (e.g. koshari) — empty until Wave 4 |

## Status workflow

1. **Wave 1:** Inventory claims + citations; scaffold tree.
2. **Wave 2:** OSINT search → `osint-findings.md` + `sources/` notes (merged from Project Store).
3. **Wave 3:** Validate claims → `confirmed` / `supported` / `conflict` / `unverified` / `incorrect`. Corrections brief in Agent Store `docs/validation-corrections-brief.md`.
4. **Wave 4–5 (applied):** Site corrections on `master` + wiring link/iframe attribution (no SVG vendoring; no LICENSE on grenwiring-svg). Soft caveats for ECU IDs / domain bitrates; Haberl / Magna / Desert Rose / GlobeGuard Sources.

## How to add a source note

Create `sources/<short-kebab-name>.md` with: URL, access date, license (if any), what portal claims it allegedly supports, IP/risk notes, and excerpts only when freely redistributable. Prefer links + summaries over wholesale copies.
