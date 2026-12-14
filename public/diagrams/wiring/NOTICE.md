# NOTICE — community wiring sheets

These SVG files are a copy of [koshari-dev/grenwiring-svg](https://github.com/koshari-dev/grenwiring-svg) pinned to commit [`1680b0a66f41f73d88032fdedd68559dd31e5e5b`](https://github.com/koshari-dev/grenwiring-svg/tree/1680b0a66f41f73d88032fdedd68559dd31e5e5b) (2026-12-02).

They are community drawings. The workshop sheets were traced from INEOS workshop material and published by the upstream project. They are not INEOS documents, they are not original to this site, and **this repository does not license them**. They are excluded from the MIT grant in `LICENSE` and from the CC BY 4.0 grant in `LICENSE-CONTENT`. Rights stay with their authors and with whoever holds rights in the workshop material they were drawn from.

## Authors

Git history at the pinned commit:

- koshari-dev <holto@hotmail.com> (34 commits)

The log has no other author names and no `Co-authored-by` trailers. The address on those commits is the public git identity of holto, the GitHub account [koshari-dev](https://github.com/koshari-dev). Earlier notes on this site also mentioned KristinaM, Mitchell300, TD5-90, and DenisM. Those names are not in the git history at this pin, so they are not listed as authors of this copy.

## What is here

| | |
| --- | --- |
| Files | 206 SVGs (42 root schematics, 164 workshop sheets) |
| Table of contents | `toc.csv` (upstream `wire-diagrams/index.csv`) |
| Size | 142.6 MB upstream, 135.4 MB after a metadata-only SVGO pass |
| Optimization | Editor metadata, comments, unused namespaces, empty containers, and numeric values past 5 decimal places. A missing xmlns is added so the file parses. Path commands are not rewritten. A file that drifts when rasterized is stored unchanged. |
| Unchanged files | 0 |
| Render failures | 0 |


Upstream file links use the pinned commit, for example a root schematic [`TRM.svg`](https://github.com/koshari-dev/grenwiring-svg/blob/1680b0a66f41f73d88032fdedd68559dd31e5e5b/TRM.svg).

## Re-sync

```bash
node scripts/kb/sync-wiring.mjs <commit-sha>
```

The weekly knowledge-base watcher reports when upstream has commits after this pin and tells you that a re-sync is available.
