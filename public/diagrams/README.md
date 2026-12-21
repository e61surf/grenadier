# Diagrams — provenance & integration

Local home for original diagrams and the vendored community wiring set.

## Original e61 Labs diagrams (CC BY 4.0)

| Asset | Path | Notes |
|---|---|---|
| Multiplex bus topology | `../assets/schematics/multiplex_bus_topology.svg` | Also inlined as the interactive bus map on Architecture |
| TRM / Redarc diode wiring | `../assets/schematics/trm_redarc_diode_wiring.svg` | Inlined on `/towing/tow-pro` in the trigger section |
| Tow-Pro cabin zones | `../assets/schematics/tow_pro_zone_overview.svg` | Original overview on `/towing/tow-pro` |
| Tow-Pro pigtail map | `../assets/schematics/tow_pro_pigtail_map.svg` | Original under-seat wire map on `/towing/tow-pro` |
| Tow-Pro diode approaches | `../assets/schematics/tow_pro_diode_approaches.svg` | Original pin 9 / pin 2 restore drawing on `/towing/tow-pro` |
| Tow-Pro 7-pin test | `../assets/schematics/tow_pro_seven_pin_test.svg` | Original brake-output test drawing on `/towing/tow-pro` |

These are original Filbey / e61 Labs diagrams synthesizing open claims. They are covered by `LICENSE-CONTENT` (CC BY 4.0), not by the MIT code license. They are not OEM drawings.

## Vendored community wiring

On 2026-12-14 the owner accepted a copy of [koshari-dev/grenwiring-svg](https://github.com/koshari-dev/grenwiring-svg) into this repo even though that project has no license (GitHub `license: null`). The earlier rule on this page was "link and attribute only, do not vendor." That rule is retired for this one repository. The files are still not owned by this site and are not covered by MIT or CC BY 4.0.

| | |
|---|---|
| Path | `wiring/` (`schematics/`, `sheets/`, `toc.csv`, `NOTICE.md`, `UPSTREAM.json`) |
| Pin | `3c6b72d8287d9f8772cd380fc41d880b4c845258` (2026-12-19). Grenadier drawings match the 2026-12-02 workshop import. Later commits only add `misc/` files, which the importer does not copy. |
| Viewer | `/wiring` and `/wiring/<slug>` |
| Upstream viewer | https://grenadierwiring.netlify.app (kept as an outbound link) |
| Forum | https://www.theineosforum.com/threads/grenadier-wiring-schematic-svg-github-repo.12422109/ |
| Re-sync | `node scripts/kb/sync-wiring.mjs <sha>` |

Git history at the pin attributes every commit to koshari-dev (holto@hotmail.com). See `wiring/NOTICE.md`.

## FuseBoxInfo (fuse maps)

| Map | URL |
|---|---|
| 2025 (preferred) | https://fuseboxinfo.com/index.php/cars/113-ineos/6140-ineos-grenadier-2025-fuses |
| 2023 | https://fuseboxinfo.com/index.php/cars/113-ineos/5460-ineos-grenadier-2023-fuses |

Third-party aggregator. Link and attribute only. Do not scrape or mirror those pages.
