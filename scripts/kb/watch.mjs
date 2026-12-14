#!/usr/bin/env node
// Knowledge-base watcher: deterministic checks that tell a human (or an LLM)
// exactly what changed since the last run, so nobody has to re-research the
// whole site to keep it fresh.
//
//   node scripts/kb/watch.mjs [--state kb/state.json] [--digest kb-digest.md]
//                             [--json kb-digest.json] [--only links,feeds,github,recalls,prices,pages,stale]
//
// Checks
//   links    Every URL cited by the site and the research notes: dead, blocked, or moved.
//   feeds    RSS/Atom feeds in kb/watch.json: new items since the last run.
//   github   Upstream repos in kb/watch.json: new commits since the last run.
//   recalls  NHTSA recall API queries in kb/watch.json: new campaign numbers.
//   prices   BOM and DIY parts with a product URL: machine-readable price outside
//            the range the site quotes, or changed since the last run.
//   pages    Regex watches on pages in kb/watch.json: matches appeared or disappeared.
//   stale    Source notes whose "Accessed" date is older than staleAfterDays.
//
// The state file only stores what is needed to diff the next run. No network
// access is needed to read the digest; no LLM is involved anywhere.

import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const args = parseArgs(process.argv.slice(2));
const CONFIG_PATH = path.join(ROOT, args.config ?? "kb/watch.json");
const STATE_PATH = path.resolve(ROOT, args.state ?? "kb/state.json");
const config = JSON.parse(await readFile(CONFIG_PATH, "utf8"));
const UA = config.userAgent ?? "grenadier-kb-watch/1.0 (+https://github.com/e61surf/grenadier)";
const TIMEOUT_MS = config.timeoutMs ?? 20000;
const ONLY = args.only ? new Set(args.only.split(",")) : null;
// Bot-protection interstitials. The watcher reports these as blocked and never tries
// to get past them: those pages need a human check.
const CHALLENGE = /\/(\.stile\/challenge|cdn-cgi\/challenge|captcha)/i;

const now = new Date();
const today = now.toISOString().slice(0, 10);

const state = existsSync(STATE_PATH) ? JSON.parse(await readFile(STATE_PATH, "utf8")) : {};
state.links ??= {};
state.feeds ??= {};
state.github ??= {};
state.recalls ??= {};
state.prices ??= {};
state.pages ??= {};

const report = { date: today, sections: [] };
const run = (name) => !ONLY || ONLY.has(name);

if (run("links")) report.sections.push(await checkLinks());
if (run("feeds")) report.sections.push(await checkFeeds());
if (run("github")) report.sections.push(await checkGithub());
if (run("recalls")) report.sections.push(await checkRecalls());
if (run("prices")) report.sections.push(await checkPrices());
if (run("pages")) report.sections.push(await checkPages());
if (run("stale")) report.sections.push(await checkStale());

state.lastRun = now.toISOString();
await mkdir(path.dirname(STATE_PATH), { recursive: true });
await writeFile(STATE_PATH, JSON.stringify(sortKeys(state), null, 2) + "\n");

report.actionable = report.sections.reduce((n, s) => n + s.items.length, 0);
const md = renderDigest(report);
if (args.digest) await writeFile(path.resolve(ROOT, args.digest), md);
if (args.json) await writeFile(path.resolve(ROOT, args.json), JSON.stringify(report, null, 2) + "\n");
process.stdout.write(md);

// ---------------------------------------------------------------- checks

async function checkLinks() {
  const section = { id: "links", title: "Links", items: [], notes: [] };
  const urls = await collectUrls();
  const skip = new Set(config.links?.skipHosts ?? []);
  const ignore = new Set(config.links?.ignore ?? []);
  const targets = [...urls.keys()].filter((u) => !skip.has(hostOf(u)) && !ignore.has(u));
  const results = await perHost(targets, async (url) => [url, await probe(url)]);
  let ok = 0, blocked = 0;
  for (const [url, r] of results) {
    const prev = state.links[url] ?? {};
    const entry = { status: r.kind, code: r.code, checked: today };
    if (r.finalUrl && r.kind === "moved") entry.finalUrl = r.finalUrl;
    entry.since = prev.status === r.kind ? prev.since ?? today : today;
    state.links[url] = entry;
    const where = urls.get(url).slice(0, 3).join(", ");
    if (r.kind === "ok") ok++;
    else if (r.kind === "blocked") blocked++;
    else if (r.kind === "dead" || r.kind === "error") {
      const isNew = prev.status !== r.kind;
      section.items.push({
        kind: r.kind,
        isNew,
        text: `${isNew ? "NEW " : ""}${r.kind.toUpperCase()} (${r.code ?? r.error}) ${url} — since ${entry.since} — cited in ${where}`,
      });
    } else if (r.kind === "moved" && prev.finalUrl !== r.finalUrl) {
      section.items.push({ kind: "moved", isNew: true, text: `MOVED ${url} → ${r.finalUrl} — cited in ${where}` });
    }
  }
  for (const url of Object.keys(state.links)) if (!urls.has(url)) delete state.links[url];
  section.notes.push(`${targets.length} URLs checked: ${ok} ok, ${blocked} blocked by bot protection (not counted as broken), ${urls.size - targets.length} skipped by host.`);
  return section;
}

async function checkFeeds() {
  const section = { id: "feeds", title: "New posts and videos", items: [], notes: [] };
  for (const feed of config.feeds ?? []) {
    const prev = state.feeds[feed.id];
    let items;
    try {
      items = parseFeed(await fetchText(feed.url));
    } catch (e) {
      section.notes.push(`Feed ${feed.id} failed: ${e.message}`);
      continue;
    }
    const seen = new Set(prev?.seen ?? []);
    const fresh = items.filter((i) => !seen.has(i.id));
    if (!prev) section.notes.push(`Feed ${feed.id} seeded with ${items.length} items.`);
    else for (const i of fresh.slice(0, feed.maxItems ?? 15)) {
      section.items.push({ kind: "feed", feed: feed.id, text: `[${feed.label}] ${i.title} — ${i.date ?? "undated"} — ${i.link}`, ...i });
    }
    state.feeds[feed.id] = { seen: [...new Set([...items.map((i) => i.id), ...seen])].slice(0, 300), checked: today };
  }
  return section;
}

async function checkGithub() {
  const section = { id: "github", title: "Upstream repositories", items: [], notes: [] };
  const headers = { accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  for (const repo of config.github ?? []) {
    try {
      const commits = JSON.parse(await fetchText(`https://api.github.com/repos/${repo.repo}/commits?per_page=10`, headers));
      const prev = state.github[repo.repo];
      const shas = commits.map((c) => c.sha);
      const head = shas[0];
      const pin = repo.repo === "koshari-dev/grenwiring-svg" ? await readWiringPin() : null;
      const samePin = pin && head && (head === pin || head.startsWith(pin) || pin.startsWith(head));
      if (pin && head && !samePin) {
        section.items.push({
          kind: "resync",
          text: `${repo.repo}: re-sync is available. Vendored sheets are pinned at ${pin.slice(0, 7)}; upstream HEAD is ${head.slice(0, 7)}. Run \`node scripts/kb/sync-wiring.mjs ${head}\`.`,
        });
      }
      if (prev) {
        const known = new Set(prev.seen);
        for (const c of commits.filter((c) => !known.has(c.sha))) {
          section.items.push({
            kind: "commit",
            text: `${repo.repo}: ${c.commit.message.split("\n")[0]} — ${c.commit.author?.date?.slice(0, 10)} — ${c.html_url}`,
          });
        }
      } else section.notes.push(`${repo.repo} seeded at ${shas[0]?.slice(0, 7)}.`);
      state.github[repo.repo] = { seen: shas, checked: today };
    } catch (e) {
      section.notes.push(`${repo.repo} failed: ${e.message}`);
    }
  }
  return section;
}

async function readWiringPin() {
  try {
    const pin = JSON.parse(await readFile(path.join(ROOT, "public/diagrams/wiring/UPSTREAM.json"), "utf8"));
    return typeof pin.sha === "string" ? pin.sha : null;
  } catch {
    return null;
  }
}

async function checkRecalls() {
  const section = { id: "recalls", title: "Recalls and complaints", items: [], notes: [] };
  const q = config.recalls?.nhtsa;
  if (!q) return section;
  const firstRun = !state.recalls.seen;
  const seen = new Set(state.recalls.seen ?? []);
  let total = 0;
  for (const year of q.years) {
    // NHTSA lists which models have recall data per year; this picks up new models
    // (e.g. Quartermaster) without editing the config.
    let models = q.models ?? [];
    try {
      const m = await fetchJsonLoose(`https://api.nhtsa.gov/products/vehicle/models?modelYear=${year}&make=${encodeURIComponent(q.make)}&issueType=r`);
      models = [...new Set([...models, ...(m.results ?? []).map((r) => r.model)])];
    } catch (e) {
      section.notes.push(`NHTSA model list ${year} failed: ${e.message}`);
    }
    for (const model of models) {
      const url = `https://api.nhtsa.gov/recalls/recallsByVehicle?make=${encodeURIComponent(q.make)}&model=${encodeURIComponent(model)}&modelYear=${year}`;
      let data;
      try {
        data = await fetchJsonLoose(url);
      } catch (e) {
        section.notes.push(`NHTSA ${model} ${year} failed: ${e.message}`);
        continue;
      }
      for (const r of data.results ?? []) {
        total++;
        const id = r.NHTSACampaignNumber;
        if (seen.has(id)) continue;
        seen.add(id);
        if (!firstRun) {
          section.items.push({
            kind: "recall",
            text: `${id} (${r.ReportReceivedDate ?? "date n/a"}) ${model} ${year}: ${r.Component} — ${String(r.Summary ?? "").slice(0, 220)}… https://www.nhtsa.gov/?nhtsaId=${id}`,
          });
        }
      }
    }
  }
  if (firstRun) section.notes.push(`Seeded with ${seen.size} campaign numbers (${total} model/year rows).`);

  // Owner complaints are the early warning for future recalls and TSBs.
  const complaintsSeen = new Set(state.recalls.complaints ?? []);
  const complaintsFirst = !state.recalls.complaints;
  for (const year of q.years) {
    for (const model of q.complaintModels ?? ["GRENADIER"]) {
      try {
        const data = await fetchJsonLoose(`https://api.nhtsa.gov/complaints/complaintsByVehicle?make=${encodeURIComponent(q.make)}&model=${encodeURIComponent(model)}&modelYear=${year}`);
        for (const c of data.results ?? []) {
          const id = String(c.odiNumber);
          if (complaintsSeen.has(id)) continue;
          complaintsSeen.add(id);
          if (!complaintsFirst) section.items.push({ kind: "complaint", text: `NHTSA complaint ${id} (${c.dateComplaintFiled}) ${model} ${year}: ${c.components} — ${String(c.summary ?? "").slice(0, 200)}…` });
        }
      } catch (e) {
        section.notes.push(`NHTSA complaints ${year} failed: ${e.message}`);
      }
    }
  }
  if (complaintsFirst) section.notes.push(`Complaints seeded with ${complaintsSeen.size} ODI numbers.`);

  const tcSeen = new Set(state.recalls.transportCanada ?? []);
  const tcFirst = !state.recalls.transportCanada;
  const tcMake = config.recalls?.transportCanada?.make;
  if (tcMake) {
    try {
      const data = await fetchJsonLoose(`https://data.tc.gc.ca/v1.3/api/eng/vehicle-recall-database/recall/make-name/${encodeURIComponent(tcMake)}`);
      const rows = data.ResultSet ?? [];
      for (const row of rows) {
        const cell = (name) => row.find?.((c) => c.Name === name)?.Value?.Literal;
        const id = String(cell("Recall number") ?? JSON.stringify(row).slice(0, 40));
        if (tcSeen.has(id)) continue;
        tcSeen.add(id);
        if (!tcFirst) section.items.push({ kind: "recall", text: `Transport Canada recall ${id} (${cell("Recall date") ?? "date n/a"}) ${cell("Model name") ?? ""} — https://data.tc.gc.ca/v1.3/api/eng/vehicle-recall-database/recall-summary/recall-number/${id}` });
      }
      if (tcFirst) section.notes.push(`Transport Canada seeded with ${tcSeen.size} recalls.`);
    } catch (e) {
      section.notes.push(`Transport Canada failed: ${e.message}`);
    }
  }
  state.recalls = { seen: [...seen].sort(), complaints: [...complaintsSeen].sort(), transportCanada: [...tcSeen].sort(), checked: today };
  return section;
}

async function checkPrices() {
  const section = { id: "prices", title: "Prices", items: [], notes: [] };
  const targets = await collectPriceTargets();
  const tolerance = config.prices?.tolerance ?? 0;
  let readable = 0;
  // Several site lines can point at one product page; fetch each page once.
  const cache = new Map();
  const results = await perHost(targets, async (t) => {
    if (!cache.has(t.url)) cache.set(t.url, readPrice(t.url));
    return [t, await cache.get(t.url)];
  });
  for (const [t, p] of results) {
    if (p == null) continue;
    readable++;
    const key = `${t.label} | ${t.url}`;
    const prev = state.prices[key];
    state.prices[key] = { price: p.price, currency: p.currency, available: p.available, checked: today };
    // The site rounds quoted prices to whole units, so allow 1 unit of slack.
    const lo = t.min * (1 - tolerance) - 1, hi = t.max * (1 + tolerance) + 1;
    const sameCurrency = (t.currency ?? "USD") === (p.currency ?? "USD");
    const outside = sameCurrency && t.min != null && t.max != null && (p.price < lo || p.price > hi);
    const changed = prev && prev.price !== p.price;
    const unavailable = p.available === false && prev?.available !== false;
    if (outside || changed || unavailable) {
      const bits = [];
      const cur = p.currency && p.currency !== "USD" ? `${p.currency} ` : "$";
      if (outside) bits.push(`site says ${cur}${t.min}–${t.max}`);
      if (changed) bits.push(`was ${cur}${prev.price}`);
      if (unavailable) bits.push("now OUT OF STOCK");
      section.items.push({ kind: "price", text: `${t.label}: ${cur}${p.price} (${bits.join("; ")}) — ${t.url} — edit ${t.file}` });
    }
  }
  section.notes.push(`${targets.length} product links, ${readable} with a machine-readable price (Shopify JSON or schema.org Offer).`);
  return section;
}

// Page watches: pull every match of a regex out of a page and report when the set
// changes (new version numbers in a changelog, a "coming soon" label disappearing).
async function checkPages() {
  const section = { id: "pages", title: "Watched pages", items: [], notes: [] };
  for (const w of config.pages ?? []) {
    let html;
    try {
      html = await fetchText(w.url);
    } catch (e) {
      section.notes.push(`${w.id} failed: ${e.message}`);
      continue;
    }
    const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const re = new RegExp(w.pattern, "gi");
    const found = [...new Set([...text.matchAll(re)].map((m) => (m[1] ?? m[0]).trim()))].sort();
    const prev = state.pages[w.id];
    if (!prev) section.notes.push(`${w.id} seeded: ${found.slice(0, 6).join(", ") || "no matches"}.`);
    else {
      const old = new Set(prev.found);
      const added = found.filter((f) => !old.has(f));
      const gone = prev.found.filter((f) => !found.includes(f));
      if (added.length || gone.length) {
        section.items.push({
          kind: "page",
          text: `[${w.label}] ${added.length ? `new: ${added.join(", ")}` : ""}${added.length && gone.length ? "; " : ""}${gone.length ? `gone: ${gone.join(", ")}` : ""} — ${w.url}${w.affects ? ` — edit ${w.affects}` : ""}`,
        });
      }
    }
    state.pages[w.id] = { found, checked: today };
  }
  return section;
}

async function checkStale() {
  const section = { id: "stale", title: "Stale source notes", items: [], notes: [] };
  const days = config.staleAfterDays ?? 120;
  const dir = path.join(ROOT, "public/research/sources");
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".md"))) {
    const text = await readFile(path.join(dir, f), "utf8");
    const m = text.match(/\*\*Accessed:\*\*\s*(\d{4}-\d{2}-\d{2})/);
    if (!m) continue;
    const age = Math.floor((now - new Date(m[1])) / 86400000);
    if (age > days) section.items.push({ kind: "stale", text: `public/research/sources/${f} last accessed ${m[1]} (${age} days)` });
  }
  return section;
}

// ---------------------------------------------------------------- sources of truth

async function collectUrls() {
  const map = new Map();
  const dirs = config.links?.scan ?? ["lib/portal", "components/portal", "public/research", "public/docs"];
  for (const dir of dirs) {
    for (const file of await walk(path.join(ROOT, dir))) {
      if (!/\.(tsx?|md)$/.test(file)) continue;
      const text = await readFile(file, "utf8");
      for (const m of text.matchAll(/https?:\/\/[^\s"'`<>()\]|]+/g)) {
        const url = m[0].replace(/[.,;:*~]+$/, "");
        if (!/^https?:\/\/[^/]+\.[a-z]{2,}/i.test(url)) continue;
        const rel = path.relative(ROOT, file);
        const list = map.get(url) ?? [];
        if (!list.includes(rel)) list.push(rel);
        map.set(url, list);
      }
    }
  }
  return map;
}

async function collectPriceTargets() {
  const bom = await import(path.join(ROOT, "lib/portal/bom.ts"));
  const diy = await import(path.join(ROOT, "lib/portal/orgg-diy.ts"));
  const out = [];
  for (const b of bom.BOM_ITEMS) {
    if (b.url && !/theineosforum|facebook|youtube/.test(b.url)) out.push({ label: `BOM ${b.code} ${b.name}`, url: b.url, min: b.minCost, max: b.maxCost, file: "lib/portal/bom.ts" });
  }
  for (const line of diy.DIY_LINES) {
    for (const l of line.links ?? []) out.push({ label: `DIY ${line.id} ${l.label}`, url: l.href, min: line.minCost, max: line.maxCost, file: "lib/portal/orgg-diy.ts" });
  }
  for (const extra of config.prices?.extra ?? []) out.push({ file: "kb/watch.json", ...extra });
  const seen = new Set();
  return out.filter((t) => {
    const key = `${t.label} | ${t.url}`;
    return seen.has(key) ? false : seen.add(key);
  });
}

// ---------------------------------------------------------------- network

async function probe(url) {
  try {
    const res = await fetchWithTimeout(url, { redirect: "follow" });
    res.body?.cancel().catch(() => {});
    const code = res.status;
    if (CHALLENGE.test(res.url)) return { kind: "blocked", code };
    if (code >= 200 && code < 300) {
      return movedMeaningfully(url, res.url) ? { kind: "moved", code, finalUrl: res.url } : { kind: "ok", code };
    }
    if ([401, 403, 405, 406, 429, 451, 503, 999].includes(code)) return { kind: "blocked", code };
    if (code === 404 || code === 410) return { kind: "dead", code };
    return { kind: "error", code };
  } catch (e) {
    const cause = e.cause?.code ?? e.name;
    if (cause === "ENOTFOUND") return { kind: "dead", error: "DNS" };
    return { kind: "error", error: cause };
  }
}

function movedMeaningfully(from, to) {
  if (!to || from === to) return false;
  const norm = (u) => {
    const x = new URL(u);
    for (const k of [...x.searchParams.keys()]) if (/^(utm_|ref|fbclid|gclid)/.test(k)) x.searchParams.delete(k);
    return (x.hostname.replace(/^www\./, "") + x.pathname.replace(/\/+$/, "") + x.search).toLowerCase();
  };
  const a = norm(from), b = norm(to);
  if (a === b) return false;
  // Generic landing pages after a redirect usually mean the cited page is gone.
  return true;
}

async function readPrice(url) {
  try {
    const u = new URL(url);
    if (u.pathname.includes("/products/")) {
      const res = await fetchWithTimeout(`${u.origin}${u.pathname.replace(/\/$/, "")}.js`);
      if (res.ok && (res.headers.get("content-type") ?? "").includes("json")) {
        const p = await res.json();
        const v = u.searchParams.get("variant");
        const variant = (v && p.variants?.find((x) => String(x.id) === v)) || p.variants?.[0];
        return { price: (variant?.price ?? p.price) / 100, currency: "USD", available: variant?.available ?? p.available };
      }
    }
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const html = await res.text();
    const micro = html.match(/itemprop=["']price["'][^>]*content=["']([\d.,]+)["']/i) ?? html.match(/content=["']([\d.,]+)["'][^>]*itemprop=["']price["']/i);
    const microCurrency = html.match(/itemprop=["']priceCurrency["'][^>]*content=["']([A-Z]{3})["']/i)?.[1];
    for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
      let data;
      try { data = JSON.parse(m[1].trim()); } catch { continue; }
      const offer = findOffer(data);
      if (offer) return offer;
    }
    if (micro) {
      return {
        price: Number(micro[1].replace(/,/g, "")),
        currency: microCurrency ?? "USD",
        available: /schema\.org\/InStock/i.test(html) ? true : /schema\.org\/OutOfStock/i.test(html) ? false : undefined,
      };
    }
  } catch {
    /* unreadable price is not an error worth reporting */
  }
  return null;
}

function findOffer(node) {
  if (!node || typeof node !== "object") return null;
  if (Array.isArray(node)) {
    for (const n of node) { const r = findOffer(n); if (r) return r; }
    return null;
  }
  const offers = node.offers;
  if (offers) {
    const o = Array.isArray(offers) ? offers[0] : offers;
    const price = Number(o.price ?? o.lowPrice);
    if (Number.isFinite(price) && price > 0) {
      return { price, currency: o.priceCurrency ?? "USD", available: o.availability ? !/OutOfStock|Discontinued/i.test(o.availability) : undefined };
    }
  }
  for (const k of ["@graph", "mainEntity", "itemListElement"]) {
    const r = findOffer(node[k]);
    if (r) return r;
  }
  return null;
}

// NHTSA answers "no results" with HTTP 400 and a valid JSON body.
async function fetchJsonLoose(url) {
  const res = await fetchWithTimeout(url);
  const text = await res.text();
  try { return JSON.parse(text); } catch { throw new Error(`HTTP ${res.status}`); }
}

async function fetchText(url, headers = {}) {
  const res = await fetchWithTimeout(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

function fetchWithTimeout(url, init = {}) {
  return fetch(url, {
    ...init,
    headers: { "user-agent": UA, accept: "*/*", ...(init.headers ?? {}) },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

// Run across hosts in parallel but one request at a time per host, with a pause,
// so a weekly run never hammers a small forum or shop.
async function perHost(items, fn) {
  const groups = new Map();
  for (const it of items) {
    const host = hostOf(typeof it === "string" ? it : it.url);
    if (!groups.has(host)) groups.set(host, []);
    groups.get(host).push(it);
  }
  const queue = [...groups.values()];
  const out = [];
  const workers = Array.from({ length: Math.min(config.concurrency ?? 8, queue.length) }, async () => {
    while (queue.length) {
      const group = queue.shift();
      for (const it of group) {
        out.push(await fn(it));
        await new Promise((r) => setTimeout(r, config.perHostDelayMs ?? 750));
      }
    }
  });
  await Promise.all(workers);
  return out;
}

// ---------------------------------------------------------------- parsing and output

function parseFeed(xml) {
  const blocks = [...xml.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/g)].map((m) => m[0]);
  return blocks.map((b) => {
    const tag = (t) => decode(b.match(new RegExp(`<${t}\\b[^>]*>([\\s\\S]*?)</${t}>`))?.[1] ?? "");
    const link = b.match(/<link\b[^>]*href="([^"]+)"/)?.[1] ?? tag("link");
    const id = tag("guid") || tag("id") || tag("yt:videoId") || link;
    const date = (tag("pubDate") || tag("published") || tag("updated")).trim();
    const d = date ? new Date(date) : null;
    return { id: id.trim(), title: tag("title").trim(), link: link.trim(), date: d && !isNaN(d) ? d.toISOString().slice(0, 10) : undefined };
  });
}

function decode(s) {
  return s
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, "&");
}

function renderDigest(r) {
  const lines = [`# Knowledge-base watch — ${r.date}`, ""];
  lines.push(r.actionable ? `${r.actionable} item(s) need a look.` : "Nothing changed that needs a look.", "");
  for (const s of r.sections) {
    lines.push(`## ${s.title} (${s.items.length})`, "");
    for (const i of s.items) lines.push(`- ${i.text}`);
    if (s.items.length) lines.push("");
    for (const n of s.notes) lines.push(`_${n}_`);
    if (s.notes.length) lines.push("");
  }
  return lines.join("\n");
}

// ---------------------------------------------------------------- utils

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const m = argv[i].match(/^--([\w-]+)(?:=(.*))?$/);
    if (m) out[m[1]] = m[2] ?? (argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true);
  }
  return out;
}

async function walk(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

function hostOf(u) {
  try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; }
}

function sortKeys(v) {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])]));
  return v;
}
