# Keeping the knowledge base fresh

The site cites about 180 external pages and quotes prices for about 25 parts. Most of the upkeep is mechanical, so a script does it. A person or an LLM only looks at what the script flags.

## Weekly: the watcher (no LLM)

`.github/workflows/kb-watch.yml` runs `scripts/kb/watch.mjs` every Monday and on demand (Actions → Knowledge-base watch → Run workflow). When something changed, it opens one issue labelled `kb-watch`, or comments on the one already open.

Run it locally with:

```bash
npm run kb:watch
```

A local run keeps its own state in `kb/state.json`, which git ignores. CI keeps its state on the `kb-watch-state` branch, so each run reports only what is new since the last one. Vercel skips that branch because the project only builds production.

| Check | What it reads | What it reports |
|---|---|---|
| Links | Every URL in `lib/portal`, `components/portal`, `public/research`, `public/docs` | Dead (404/410/DNS), moved to a different page, or erroring. Pages behind bot protection count as blocked, not broken. |
| Prices | `BOM_ITEMS` in `lib/portal/bom.ts`, `DIY_LINES` in `lib/portal/orgg-diy.ts`, plus `prices.extra` in `kb/watch.json` | The shop's machine-readable price (Shopify JSON, schema.org) is outside the range the site quotes, has changed, or the item went out of stock. |
| Feeds | YouTube channels and shop feeds in `kb/watch.json` | New videos and products. |
| GitHub | Upstream repos in `kb/watch.json` (the community wiring repo) | New commits. When `koshari-dev/grenwiring-svg` is ahead of the pin in `public/diagrams/wiring/UPSTREAM.json`, the issue says a re-sync is available and names `node scripts/kb/sync-wiring.mjs <sha>`. |
| Recalls | NHTSA recalls and owner complaints, Transport Canada recalls | New campaign or complaint numbers. New NHTSA model strings are picked up automatically. |
| Pages | Regex watches in `kb/watch.json` (AVD changelog versions, OBDb INEOS/Grenadier coverage, GlobeGuard TPMS, Desert Rose beta, Redarc fit list, wiring sheet count) | A watched value appeared or disappeared. |
| Stale notes | `**Accessed:**` dates in `public/research/sources/*.md` | Notes older than `staleAfterDays` (120). |

The links and prices come from the site's own data files, so a new citation or BOM line is watched as soon as it is merged. Only add a source to `kb/watch.json` if the site doesn't already cite it.

## Triage an issue

Most items take a minute and need no research:

- **Dead or moved link:** point it at the new URL, or remove it and say so in `public/research/citations.md`.
- **Price outside the range:** update `minCost`/`maxCost` and the dated note on that line.
- **New video or product:** add it to the media catalog if it shows a Grenadier install, or ignore it.
- **New recall or complaint:** check the make and model on the regulator's page before adding anything. Quartermaster is filed under `GRENADIER` at NHTSA.
- **Watched page changed:** read the page, then update the file named in the item.

Close the issue when it is clear. The next run opens a new one.

Hand an item to an LLM (for example Claude Code) only when it needs judgment, such as a new wiring sheet that may change the bus model. Give it the issue and the file named in the item, not the whole site.

## By hand: sources a script can't read

- **theineosforum.com** is behind a bot challenge, so the watcher marks every forum link as blocked and never tries to get past it. Once a month, skim the threads cited in `lib/portal/references.ts` for new replies, especially the trailer-brake, CAN-bus and audio threads.
- **Facebook groups** need a login and are skipped.

## Quarterly: a research sweep

Every few months, or after big news, run a wider sweep for things no feed announces: new tools, new model years, corrections. `kb/research-briefs.md` has the four briefs used for the December 2026 sweep. Hand each one to its own research agent, then apply what holds up on a branch and open a pull request.
