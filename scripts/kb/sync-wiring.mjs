#!/usr/bin/env node
// Re-import community wiring SVGs from koshari-dev/grenwiring-svg at one commit.
//
//   node scripts/kb/sync-wiring.mjs <sha>
//
// Copies root schematics and wire-diagrams/*.svg into public/diagrams/wiring/,
// runs a conservative SVGO pass, and rewrites the catalog, NOTICE, and pin file.
// The script does not commit. Diagram geometry is kept: a file stays in its
// original form when optimization drops elements or the raster drifts.

import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { optimize } from "svgo";
import { Resvg } from "@resvg/resvg-js";

const exec = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const REPO = "koshari-dev/grenwiring-svg";
const REMOTE = `https://github.com/${REPO}.git`;
const DEST = path.join(ROOT, "public/diagrams/wiring");
const shaArg = process.argv[2];

if (!shaArg || !/^[0-9a-f]{7,40}$/i.test(shaArg)) {
  console.error("Usage: node scripts/kb/sync-wiring.mjs <commit-sha>");
  process.exit(1);
}

const PLUGINS = [
  "removeDoctype",
  "removeXMLProcInst",
  "removeComments",
  "removeMetadata",
  "removeEditorsNSData",
  "cleanupAttrs",
  "removeScripts",
  "removeEmptyAttrs",
  "removeEmptyContainers",
  "removeUnusedNS",
  "sortAttrs",
  { name: "cleanupNumericValues", params: { floatPrecision: 5 } },
];

// Chapter titles follow wire-diagrams/index.csv (the workshop table of contents).
const SECTION_TITLES = {
  "0": "Station wagon",
  "1": "Table of contents",
  "2": "Bus topology",
  "3": "Power distribution and grounding",
  "4": "Body, gateway, and comfort",
  "5": "Lighting and trailer",
  "6": "Air conditioning",
  "7": "Seats",
  "8": "Instruments, audio, and calls",
  "9": "Safety",
  "10": "Engine and transmission",
  "11": "Chassis",
  "12": "Parking and cameras",
  "20": "Pick-up",
  "22": "Bus topology (pick-up)",
  "23": "Power distribution and grounding (pick-up)",
  "24": "Body, gateway, and comfort (pick-up)",
  "25": "Lighting and trailer (pick-up)",
  "26": "Air conditioning (pick-up)",
  "27": "Seats (pick-up)",
  "28": "Instruments, audio, and calls (pick-up)",
  "29": "Safety (pick-up)",
  "30": "Engine and transmission (pick-up)",
  "31": "Chassis (pick-up)",
  "32": "Parking and cameras (pick-up)",
  "40": "In-line connectors",
  "50": "Modification documentation",
};

const MODULE_RULES = [
  ["BCM", /\bBCM\b|Body Control Module/i],
  ["ETGW", /\bETGW\b|Gateway\+/i],
  ["TRM", /\bTRM\b|Trailer Module|Au towing|Au_towing/i],
  ["SCM", /\bSCM\b|Steering Column Module/i],
  ["DME", /\bDME\b|Engine Interface Petrol|\bDxE\b/i],
  ["DDE", /\bDDE\b|Engine Interface Diesel|\bDxE\b/i],
  ["ESC", /\bESC\b|Electronic Stability Control/i],
  ["EHPS", /\bEHPS\b|Electro[- ]?Hydraulic Power Steering/i],
  ["PDC", /\bPDC\b|Park Distance/i],
  ["RVC", /Rear View Camera/i],
  ["FCM", /Front Camera/i],
  ["HU", /\bICH\b|Headunit|Head Unit|Speaker System|(^|\/)Audio\.svg/i],
  ["TTC", /\bTTC\b/i],
  ["ACM", /Safety Syetem|Safety System|(^|\/)safety\.svg/i],
  ["CCU", /Air Conditioning|(^|\/)AirCon\b/i],
  ["EGS", /Transmission\s*&\s*Cruise|Transmission Cruise/i],
];

const BUS_RULES = [
  ["bodycan", /BODY[-_ ]?Can/i],
  ["chcan", /CH[-_ ]?Can/i],
  ["facan", /FA[-_ ]?Can/i],
  ["lpcan", /LP[-_ ]?Can/i],
  ["flexray", /FlexRay/i],
  ["hmi", /HMI/i],
  ["lin", /\bLIN\b/i],
  ["dcan", /D[-_ ]?CAN/i],
  ["etgw", /\bETGW\b|Gateway\+/i],
];

const tmp = await mkdtemp(path.join(os.tmpdir(), "grenwiring-"));
try {
  console.error(`Cloning ${REPO}…`);
  await git(["clone", "--quiet", REMOTE, tmp]);
  await git(["checkout", "--quiet", shaArg], tmp);
  const sha = (await git(["rev-parse", "HEAD"], tmp)).trim();
  const committedAt = (await git(["log", "-1", "--format=%cI"], tmp)).trim();
  const authorLines = (await git(["log", "--format=%an\t%ae"], tmp)).trim().split("\n").filter(Boolean);
  const authorMap = new Map();
  for (const line of authorLines) {
    const [name, email] = line.split("\t");
    const key = `${name}\0${email}`;
    authorMap.set(key, (authorMap.get(key) ?? 0) + 1);
  }
  const authors = [...authorMap.entries()]
    .map(([key, commits]) => {
      const [name, email] = key.split("\0");
      return { name, email, commits };
    })
    .sort((a, b) => b.commits - a.commits || a.name.localeCompare(b.name));

  const tocPath = path.join(tmp, "wire-diagrams/index.csv");
  const tocRows = existsSync(tocPath) ? parseCsv(await readFile(tocPath, "utf8")).slice(1) : [];
  const tocByFile = new Map();
  for (const row of tocRows) {
    const filename = (row[2] ?? "").trim();
    const bookmark = (row[1] ?? "").trim();
    if (filename) tocByFile.set(filename, bookmark);
  }

  const rootSvgs = (await listSvgs(tmp)).filter((name) => !name.includes("/"));
  const sheetSvgs = (await listSvgs(path.join(tmp, "wire-diagrams"))).sort(bySheetNumber);

  await rm(path.join(DEST, "schematics"), { recursive: true, force: true });
  await rm(path.join(DEST, "sheets"), { recursive: true, force: true });
  await mkdir(path.join(DEST, "schematics"), { recursive: true });
  await mkdir(path.join(DEST, "sheets"), { recursive: true });
  const gitkeep = path.join(DEST, ".gitkeep");
  if (existsSync(gitkeep)) await rm(gitkeep);

  const keptOriginal = [];
  const renderFailures = [];
  const sheets = [];
  let bytesBefore = 0;
  let bytesAfter = 0;

  let done = 0;
  const total = rootSvgs.length + sheetSvgs.length;
  for (const filename of rootSvgs) {
    const record = await importOne({
      sha,
      srcDir: tmp,
      filename,
      kind: "schematic",
      bookmark: null,
      keptOriginal,
      renderFailures,
    });
    bytesBefore += record.bytesBefore;
    bytesAfter += record.bytesAfter;
    sheets.push(record.sheet);
    done += 1;
    if (done % 20 === 0 || done === total) console.error(`  ${done}/${total}`);
  }
  for (const filename of sheetSvgs) {
    const record = await importOne({
      sha,
      srcDir: path.join(tmp, "wire-diagrams"),
      filename,
      kind: "workshop",
      bookmark: tocByFile.get(filename) ?? null,
      keptOriginal,
      renderFailures,
    });
    bytesBefore += record.bytesBefore;
    bytesAfter += record.bytesAfter;
    sheets.push(record.sheet);
    done += 1;
    if (done % 20 === 0 || done === total) console.error(`  ${done}/${total}`);
  }

  assignPages(sheets);
  const slugs = new Map();
  for (const sheet of sheets) {
    if (slugs.has(sheet.slug)) throw new Error(`Slug collision: ${sheet.slug} (${slugs.get(sheet.slug)} and ${sheet.filename})`);
    slugs.set(sheet.slug, sheet.filename);
  }

  if (existsSync(tocPath)) {
    await writeFile(path.join(DEST, "toc.csv"), await readFile(tocPath));
  }

  const importedAt = new Date().toISOString().slice(0, 10);
  const sections = buildSections(sheets);
  const catalog = {
    repo: REPO,
    sha,
    committedAt,
    importedAt,
    license: null,
    repoUrl: `https://github.com/${REPO}`,
    treeUrl: `https://github.com/${REPO}/tree/${sha}`,
    viewerUrl: "https://grenadierwiring.netlify.app",
    forumUrl: "https://www.theineosforum.com/threads/grenadier-wiring-schematic-svg-github-repo.12422109/",
    authors,
    bytesBefore,
    bytesAfter,
    fileCount: sheets.length,
    svgo: {
      note: "Editor metadata, comments, unused namespaces, empty containers, and numeric values past 5 decimal places. A missing xmlns is added so the file parses. Path commands are not rewritten. A file that drifts when rasterized is stored unchanged.",
      keptOriginal,
    },
    renderFailures,
    sections,
    sheets,
  };

  await writeFile(path.join(ROOT, "lib/portal/wiring-catalog.json"), JSON.stringify(catalog, null, 2) + "\n");
  await writeFile(
    path.join(DEST, "UPSTREAM.json"),
    JSON.stringify(
      {
        repo: REPO,
        sha,
        committedAt,
        importedAt,
        license: null,
        fileCount: sheets.length,
        bytesBefore,
        bytesAfter,
        keptOriginal: keptOriginal.length,
        renderFailures,
      },
      null,
      2,
    ) + "\n",
  );
  await writeFile(path.join(DEST, "NOTICE.md"), renderNotice(catalog));

  const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
  console.error(
    `Imported ${sheets.length} SVGs at ${sha.slice(0, 12)} (${mb(bytesBefore)} → ${mb(bytesAfter)}). ` +
      `${keptOriginal.length} kept original. ${renderFailures.length} failed to render.`,
  );
  if (renderFailures.length) {
    for (const failure of renderFailures) console.error(`  render: ${failure.file}: ${failure.reason}`);
  }
} finally {
  await rm(tmp, { recursive: true, force: true });
}

async function importOne({ sha, srcDir, filename, kind, bookmark, keptOriginal, renderFailures }) {
  const upstreamPath = kind === "workshop" ? `wire-diagrams/${filename}` : filename;
  const raw = await readFile(path.join(srcDir, filename), "utf8");
  const bytesBefore = Buffer.byteLength(raw);
  // Relay-IEC.svg has no xmlns. Browsers and resvg then fail to find an SVG root.
  // The declaration does not change any drawing element.
  const source = ensureNamespace(raw);
  let svg = source;
  let optimized = false;
  try {
    const result = optimize(source, { path: filename, multipass: false, plugins: PLUGINS });
    if (!result.data || !result.data.includes("<svg")) throw new Error("SVGO returned no svg");
    if (!structureHeld(source, result.data)) throw new Error("element count changed");
    const drift = rasterDrift(source, result.data);
    if (drift) throw new Error(drift);
    if (Buffer.byteLength(result.data) < bytesBefore) {
      svg = result.data;
      optimized = true;
    }
  } catch (error) {
    keptOriginal.push({ file: upstreamPath, reason: error.message });
    svg = source;
  }

  const renderError = rasterError(svg);
  if (renderError) renderFailures.push({ file: upstreamPath, reason: renderError });

  const folder = kind === "workshop" ? "sheets" : "schematics";
  await writeFile(path.join(DEST, folder, filename), svg);
  const bytesAfter = Buffer.byteLength(svg);
  const parsed = kind === "workshop" ? parseBookmark(bookmark, filename) : parseSchematic(filename);
  const text = `${filename} ${parsed.title} ${bookmark ?? ""}`;
  const modules = MODULE_RULES.filter(([, rule]) => rule.test(text)).map(([id]) => id);
  let buses = BUS_RULES.filter(([, rule]) => rule.test(text)).map(([id]) => id);
  if (/^(BusTopography|GrenadierBusTopology)/i.test(filename)) {
    buses = ["bodycan", "chcan", "facan", "lpcan", "flexray", "hmi", "lin", "dcan"];
  }
  const { width, height } = dimensions(svg);
  const keywords = keywordsFor(text, modules);

  return {
    bytesBefore,
    bytesAfter,
    sheet: {
      slug: slugify(filename),
      title: parsed.title,
      filename,
      href: `/wiring/${slugify(filename)}`,
      src: `/diagrams/wiring/${folder}/${encodeURIComponent(filename)}`,
      upstreamPath,
      upstreamUrl: `https://github.com/${REPO}/blob/${sha}/${upstreamPath.split("/").map(encodeURIComponent).join("/")}`,
      kind,
      ph: parsed.ph,
      sectionId: parsed.sectionId,
      drive: parsed.drive,
      body: parsed.body,
      groupKey: parsed.groupKey,
      page: 1,
      width,
      height,
      bytes: bytesAfter,
      optimized,
      modules,
      buses,
      keywords,
    },
  };
}

function ensureNamespace(svg) {
  if (/<svg\b[^>]*\bxmlns\s*=/.test(svg)) return svg;
  return svg.replace(/<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"');
}

function structureHeld(before, after) {
  const count = (svg, tag) => (svg.match(new RegExp(`<${tag}\\b`, "g")) || []).length;
  if (count(after, "text") !== count(before, "text")) return false;
  if (count(after, "image") !== count(before, "image")) return false;
  if (count(after, "path") < count(before, "path")) return false;
  const viewBefore = before.match(/viewBox="[^"]+"/);
  const viewAfter = after.match(/viewBox="[^"]+"/);
  if (Boolean(viewBefore) !== Boolean(viewAfter)) return false;
  const ids = new Set([...after.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  const missing = [...after.matchAll(/(?:xlink:)?href="#([^"]+)"/g)].some((match) => !ids.has(match[1]));
  return !missing;
}

function rasterDrift(before, after) {
  let a;
  let b;
  try {
    a = raster(before);
    b = raster(after);
  } catch (error) {
    return `raster failed: ${error.message}`;
  }
  if (a.width !== b.width || a.height !== b.height || a.pixels.length !== b.pixels.length) return "raster size changed";
  let changed = 0;
  let max = 0;
  const pixels = a.pixels.length / 4;
  for (let i = 0; i < a.pixels.length; i += 4) {
    const delta = Math.abs(a.pixels[i] - b.pixels[i]) + Math.abs(a.pixels[i + 1] - b.pixels[i + 1]) + Math.abs(a.pixels[i + 2] - b.pixels[i + 2]);
    if (delta) changed += 1;
    if (delta > max) max = delta;
  }
  const changedPct = (100 * changed) / pixels;
  if (changedPct > 0.02 || max > 64) return `raster drift ${changedPct.toFixed(3)}% max ${max}`;
  return null;
}

function rasterError(svg) {
  try {
    const image = raster(svg);
    if (!image.width || !image.height || image.pixels.length < 16) return "empty raster";
    return null;
  } catch (error) {
    return error.message;
  }
}

function raster(svg) {
  const image = new Resvg(svg, {
    fitTo: { mode: "width", value: 480 },
    font: { loadSystemFonts: false },
    background: "white",
    logLevel: "off",
  }).render();
  return { width: image.width, height: image.height, pixels: image.pixels };
}

function parseBookmark(bookmark, filename) {
  const source = bookmark || filename.replace(/\.svg$/i, "").replace(/^\d+-PH-/, "PH-").replace(/-/g, " ");
  const match = source.match(/^PH-([\d.]+)\s+-\s+([\s\S]+)$/);
  const ph = match?.[1] ?? phFromFilename(filename);
  const major = ph ? ph.split(".")[0] : "workshop";
  let rest = match ? match[2] : source;
  const drive = /\bLHD\b/.test(rest) ? "LHD" : /\bRHD\b/.test(rest) ? "RHD" : null;
  const body = /\bPU\b/.test(rest) ? "PU" : /\bSW\b/.test(rest) ? "SW" : null;
  const title = rest
    .replace(/\bLHD\b/g, " ")
    .replace(/\bRHD\b/g, " ")
    .replace(/\bSW\b/g, " ")
    .replace(/\bPU\b/g, " ")
    .replace(/\s+-\s+/g, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s-]+|[\s-]+$/g, "")
    .trim();
  return {
    ph,
    title: title || filename,
    sectionId: major,
    drive,
    body,
    groupKey: `workshop|${major}|${title.toLowerCase()}`,
  };
}

function parseSchematic(filename) {
  const stem = filename.replace(/\.svg$/i, "");
  const drive = /LHD/i.test(stem) ? "LHD" : /RHD/i.test(stem) ? "RHD" : null;
  let base = stem.replace(/LHD|RHD/gi, " ");
  base = base.replace(/[_]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
  base = base.replace(/\s+\d+$/g, " ").replace(/\s{2,}/g, " ").trim();
  if (/^Au\b/.test(base)) base = base.replace(/^Au\b/, "AU");
  const groupStem = base.toLowerCase().replace(/[^a-z0-9]+/g, "");
  return {
    ph: null,
    title: base,
    sectionId: "schematics",
    drive,
    body: null,
    groupKey: `schematic|${groupStem}`,
  };
}

function assignPages(sheets) {
  const groups = new Map();
  for (const sheet of sheets) {
    const key = `${sheet.groupKey}|${sheet.drive ?? ""}|${sheet.body ?? ""}`;
    const list = groups.get(key) ?? [];
    list.push(sheet);
    groups.set(key, list);
  }
  for (const list of groups.values()) {
    list.sort((a, b) => pageSortKey(a.filename) - pageSortKey(b.filename) || a.filename.localeCompare(b.filename));
    list.forEach((sheet, index) => {
      sheet.page = index + 1;
    });
  }
}

function buildSections(sheets) {
  const order = ["schematics", ...Object.keys(SECTION_TITLES)];
  const ids = [...new Set(sheets.map((sheet) => sheet.sectionId))];
  ids.sort((a, b) => {
    const ai = order.indexOf(a);
    const bi = order.indexOf(b);
    if (ai === -1 && bi === -1) return a.localeCompare(b, undefined, { numeric: true });
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
  return ids.map((id) => ({
    id,
    title: id === "schematics" ? "Community schematics" : (SECTION_TITLES[id] ?? `Section ${id}`),
    count: sheets.filter((sheet) => sheet.sectionId === id).length,
  }));
}

function keywordsFor(text, modules) {
  const keywords = [];
  if (modules.includes("TRM") || /towing|trailer/i.test(text)) keywords.push("7-pin", "trailer", "tow");
  if (/redarc|bcdc/i.test(text)) keywords.push("redarc", "bcdc");
  if (/Interior Electrical Centre|\bIEC\b/i.test(text)) keywords.push("iec", "under seat", "fuse");
  if (/Power Distribution|\bAFB\b|\bUEC\b|\bPDM\b/i.test(text)) keywords.push("fuse", "power");
  return keywords;
}

function renderNotice(catalog) {
  const authorLines = catalog.authors.map((author) => `- ${author.name} <${author.email}> (${author.commits} commit${author.commits === 1 ? "" : "s"})`).join("\n");
  const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
  return `# NOTICE — community wiring sheets

These SVG files are a copy of [${catalog.repo}](${catalog.repoUrl}) pinned to commit [\`${catalog.sha}\`](${catalog.treeUrl}) (${catalog.committedAt.slice(0, 10)}).

They are community drawings. The workshop sheets were traced from INEOS workshop material and published by the upstream project. They are not INEOS documents, they are not original to this site, and **this repository does not license them**. They are excluded from the MIT grant in \`LICENSE\` and from the CC BY 4.0 grant in \`LICENSE-CONTENT\`. Rights stay with their authors and with whoever holds rights in the workshop material they were drawn from.

## Authors

Git history at the pinned commit:

${authorLines || "- (no commits)"}

The log has no other author names and no \`Co-authored-by\` trailers. The address on those commits is the public git identity of holto, the GitHub account [koshari-dev](https://github.com/koshari-dev). Earlier notes on this site also mentioned KristinaM, Mitchell300, TD5-90, and DenisM. Those names are not in the git history at this pin, so they are not listed as authors of this copy.

## What is here

| | |
| --- | --- |
| Files | ${catalog.fileCount} SVGs (${catalog.sheets.filter((sheet) => sheet.kind === "schematic").length} root schematics, ${catalog.sheets.filter((sheet) => sheet.kind === "workshop").length} workshop sheets) |
| Table of contents | \`toc.csv\` (upstream \`wire-diagrams/index.csv\`) |
| Size | ${mb(catalog.bytesBefore)} upstream, ${mb(catalog.bytesAfter)} after a metadata-only SVGO pass |
| Optimization | ${catalog.svgo.note} |
| Unchanged files | ${catalog.svgo.keptOriginal.length} |
| Render failures | ${catalog.renderFailures.length} |

${catalog.renderFailures.length ? catalog.renderFailures.map((failure) => `- \`${failure.file}\`: ${failure.reason}`).join("\n") + "\n" : ""}
Upstream file links use the pinned commit, for example a root schematic [\`TRM.svg\`](${catalog.repoUrl}/blob/${catalog.sha}/TRM.svg).

## Re-sync

\`\`\`bash
node scripts/kb/sync-wiring.mjs <commit-sha>
\`\`\`

The weekly knowledge-base watcher reports when upstream has commits after this pin and tells you that a re-sync is available.
`;
}

function slugify(filename) {
  return filename
    .replace(/\.svg$/i, "")
    .normalize("NFKD")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function phFromFilename(filename) {
  return filename.match(/PH-([\d.]+)/)?.[1] ?? null;
}

function pageSortKey(filename) {
  const lead = filename.match(/^(\d+)/);
  if (lead) return Number(lead[1]);
  const trailing = filename.replace(/\.svg$/i, "").match(/(?:_|\s)(\d+)$/);
  return 100000 + (trailing ? Number(trailing[1]) : 0);
}

function dimensions(svg) {
  const viewBox = svg.match(/viewBox="\s*[-\d.]+\s+[-\d.]+\s+([-\d.]+)\s+([-\d.]+)\s*"/);
  if (viewBox) return { width: Math.round(Number(viewBox[1])), height: Math.round(Number(viewBox[2])) };
  const width = svg.match(/\bwidth="([\d.]+)/);
  const height = svg.match(/\bheight="([\d.]+)/);
  return { width: Math.round(Number(width?.[1] ?? 1200)), height: Math.round(Number(height?.[1] ?? 800)) };
}

function bySheetNumber(a, b) {
  return (Number(a.match(/^(\d+)/)?.[1] ?? 0) - Number(b.match(/^(\d+)/)?.[1] ?? 0)) || a.localeCompare(b);
}

async function listSvgs(dir) {
  const { readdir } = await import("node:fs/promises");
  if (!existsSync(dir)) return [];
  const entries = await readdir(dir, { withFileTypes: true });
  return entries.filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".svg")).map((entry) => entry.name);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else quoted = false;
      } else cur += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(cur);
      cur = "";
    } else if (char === "\n") {
      row.push(cur);
      rows.push(row);
      row = [];
      cur = "";
    } else if (char !== "\r") cur += char;
  }
  if (cur.length || row.length) {
    row.push(cur);
    rows.push(row);
  }
  return rows.filter((cells) => cells.some((cell) => cell.trim()));
}

function git(args, cwd = tmp) {
  return exec("git", args, { cwd, maxBuffer: 16_000_000 }).then((result) => result.stdout);
}
