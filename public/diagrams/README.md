# Diagrams — provenance & integration

Local home for open-source / original wiring and topology assets.

## Already in this repo (original e61 Labs)

| Asset | Path | Notes |
|---|---|---|
| Multiplex bus topology | `../assets/schematics/multiplex_bus_topology.svg` (~7 KB) | Also inlined as interactive SVG in Architecture tab (`#busTopologyPanel`) |
| TRM / Redarc diode wiring | `../assets/schematics/trm_redarc_diode_wiring.svg` (~7 KB) | Also inlined in Towing tab |

These are original Filbey / e61 Labs diagrams synthesizing open claims — **not** OEM drawings.

## Upstream wiring — link + attribute only (no vendoring)

### koshari-dev / grenwiring-svg

| Field | Value |
|---|---|
| GitHub | https://github.com/koshari-dev/grenwiring-svg |
| Interactive viewer | https://grenadierwiring.netlify.app |
| Forum announcement | https://www.theineosforum.com/threads/grenadier-wiring-schematic-svg-github-repo.12422109/ |
| License | **None declared** (no `LICENSE` file; GitHub `license: null` as of 2026-10-16). Treat as all-rights-reserved until clarified. **Do not** bulk-rehost SVGs as owned content. |
| Maintainers | holto; contributors KristinaM, Mitchell300, TD5-90, DenisM |

**Wave 4–5 site integration (live):**

- Architecture tab: **Open Wiring Diagrams** panel — provenance copy, attribution bar, optional iframe embed of the Netlify viewer, deep links to GitHub + viewer + forum.
- Tools tab: attributed card (holto / koshari-dev — not OEM; no LICENSE → link only).
- Sources: REF #53 (GitHub), #54 (viewer), #31 (forum).
- Fuse maps: FuseBoxInfo **link + attribute only** (2023 REF #5, 2025 REF #66) — do not scrape/mirror.

**Do not** clone large upstream SVGs into `diagrams/wiring/` or `vendor/` until SPDX license or written permission exists.

### FuseBoxInfo (fuse maps)

| Map | URL |
|---|---|
| 2025 (preferred) | https://fuseboxinfo.com/index.php/cars/113-ineos/6140-ineos-grenadier-2025-fuses |
| 2023 | https://fuseboxinfo.com/index.php/cars/113-ineos/5460-ineos-grenadier-2023-fuses |

Third-party aggregator; Cloudflare-protected. Cite for FI16/FI19/FI37/FU05 (ETGW), FI14 (TRM), etc. Soften “primary” language — community aggregator, not OEM handbook.

## Empty staging

`wiring/` — reserved for attributed, license-cleared assets. Currently only `.gitkeep`.
