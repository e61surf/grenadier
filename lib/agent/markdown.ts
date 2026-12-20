import { BUS_DETAILS } from "@/lib/portal/buses";
import { DIDS } from "@/lib/portal/dids";
import { ECU_LIST } from "@/lib/portal/ecus";
import { FLASH_STEPS } from "@/lib/portal/flash-steps";
import { BOM_ITEMS } from "@/lib/portal/bom";
import {
  DIY_LINES,
  FOUR_WIRE_BANNER,
  INSTALL_TIME,
  ORGG_PRODUCT,
  SOCKET_HOOKUP,
  SOCKET_NOTE,
  VEHICLE_HOOKUP,
} from "@/lib/portal/orgg-diy";
import {
  REAR_BUMPER_BEHIND,
  REAR_BUMPER_CAVEATS,
  REAR_BUMPER_PARTS_NOTE,
  REAR_BUMPER_PATH,
  REAR_BUMPER_PHOTOS,
  REAR_BUMPER_REFIT,
  REAR_BUMPER_SOURCE,
  REAR_BUMPER_STAGES,
  REAR_BUMPER_SUMMARY,
  REAR_BUMPER_TOOLS,
} from "@/lib/portal/rear-bumper";
import {
  TOW_PRO_AU,
  TOW_PRO_CAVEATS,
  TOW_PRO_CHMSL,
  TOW_PRO_DIODE,
  TOW_PRO_LINK,
  TOW_PRO_PARTS,
  TOW_PRO_PATH,
  TOW_PRO_RELATED,
  TOW_PRO_SOURCES,
  TOW_PRO_FIGURES,
  TOW_PRO_STAGES,
  TOW_PRO_SUMMARY,
  TOW_PRO_WIRES,
} from "@/lib/portal/tow-pro";
import { REFERENCES } from "@/lib/portal/references";
import { TOOL_MATRIX } from "@/lib/portal/tools";
import { SECTIONS } from "@/lib/agent/paths";
import { WIRING_CATALOG, shortSha, variantLabel } from "@/lib/portal/wiring";

const REFERENCE_LABELS: Record<string, string> = {
  CAN_UDS: "CAN and UDS",
  TOOLS_HW: "Tools and hardware",
  TOWING: "Towing",
};

function cell(value: string) {
  return value.replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
}

function table(headers: string[], rows: string[][]) {
  const head = `| ${headers.map(cell).join(" | ")} |`;
  const rule = `| ${headers.map(() => "---").join(" | ")} |`;
  const body = rows.map((row) => `| ${row.map(cell).join(" | ")} |`).join("\n");
  return [head, rule, body].join("\n");
}

function link(label: string, href: string) {
  const text = label.replace(/[\[\]]/g, "");
  return `[${text}](${href.replace(/\)/g, "%29")})`;
}

function frontmatter(fields: Record<string, string>) {
  const lines = ["---", ...Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`), "---", ""];
  return lines.join("\n");
}

function sectionFrontmatter(id: string, extra: Record<string, string> = {}) {
  const section = SECTIONS.find((item) => item.id === id) ?? SECTIONS[0];
  return frontmatter({
    title: section.title,
    description: section.description,
    html: section.htmlPath,
    ...extra,
  });
}

function architectureMarkdown() {
  const buses = Object.entries(BUS_DETAILS)
    .map(([key, bus]) => {
      const bullets = bus.bullets.map((bullet) => `- ${bullet}`).join("\n");
      return [`## ${bus.title}`, "", `Key: \`${key}\`. ${bus.badge}. ${bus.speed}.`, "", bus.desc, "", bullets].join("\n");
    })
    .join("\n\n");

  const ecus = table(
    ["Acronym", "Name", "Request", "Response", "Bus", "Notes"],
    ECU_LIST.map((ecu) => [ecu.acronym, ecu.name, ecu.req, ecu.res, ecu.bus, ecu.notes]),
  );

  return [
    sectionFrontmatter("architecture", { also_html: "/" }),
    "# Architecture",
    "",
    SECTIONS.find((section) => section.id === "architecture")!.description,
    "",
    "The OBD-II port does not talk to modules directly. Requests pass through the Entry & Terminal Gateway (ETGW). Full records: [ECUs](/data/ecus.json), [buses](/data/buses.json).",
    "",
    "The longer essay at [/docs/ineos_grenadier_diagnostics_architecture.md](/docs/ineos_grenadier_diagnostics_architecture.md) can lag these tables. When they disagree, use this note and the JSON records.",
    "",
    `Workshop wiring sheets for these buses and modules are on [Wiring](/wiring.md) and in [wiring.json](/data/wiring.json).`,
    "",
    buses,
    "",
    "## ECUs",
    "",
    ecus,
    "",
  ].join("\n");
}

function heritageMarkdown() {
  return [
    sectionFrontmatter("heritage"),
    "# Heritage",
    "",
    "BMW 3.0L inline-sixes (B58C petrol with Bosch MG1 and ZF 8HP51, B57 diesel with Bosch MD1 and ZF 8HP76) and a BMW-sourced gear selector, with INEOS software. ISTA, E-Sys, INPA, and BimmerCode do not open a session. The HTML page holds the full comparison with Defender L663 and BMW G-series.",
    "",
    "Three blockers:",
    "",
    "1. No BMW gateway handshake. ETGW (0x0682) does not emulate a BDC/ZGW DoIP boot sequence, and it drops unauthenticated BMW diagnostic frames.",
    "2. INEOS-specific engine firmware on the shared Infineon TriCore AURIX silicon. Memory maps and calibrations are not the BMW donor maps.",
    "3. Different 0x27 seed-key tables on the DME (0x0692) and ETGW. An extended session (0x10 03) or a proprietary write returns NRC 0x33.",
    "",
    "Related records: [ECUs](/data/ecus.json), [UDS](/data/uds.json).",
    "",
  ].join("\n");
}

function udsMarkdown() {
  const dids = table(
    ["ID", "Name", "Service key", "Note"],
    DIDS.map((did) => [did.id, did.name, did.service, did.note]),
  );
  const steps = FLASH_STEPS.map(
    (step) => `### ${step.step}. ${step.title}\n\n\`${step.service}\`. ${step.desc}\n\n${step.sec}`,
  ).join("\n\n");

  return [
    sectionFrontmatter("uds"),
    "# UDS",
    "",
    "Reading codes and identification data is open. Coding and flashing need security access, and flashing also needs a signature check. Example frames in [uds.json](/data/uds.json) are addressed to the BCM. Flash traces in [flash-steps.json](/data/flash-steps.json) use the DME address 0x0692 / 0x0612.",
    "",
    "## DIDs and services",
    "",
    dids,
    "",
    "## Flashing sequence",
    "",
    steps,
    "",
  ].join("\n");
}

function toolsMarkdown() {
  const rows = table(
    ["Tool", "Role", "Layer", "License", "Fit"],
    TOOL_MATRIX.map((row) => [row.tool, row.role, row.layer, row.license, row.fit]),
  );
  const links = TOOL_MATRIX.filter((row) => row.href)
    .map((row) => `- ${link(row.tool, row.href!)}`)
    .join("\n");

  return [
    sectionFrontmatter("tools"),
    "# Tools",
    "",
    "Dealer, aftermarket, and open-source stacks. Narrative on Desert Rose, AVD, and a dual-channel interface design stays on the HTML page. This table is the comparison. Full records: [tools.json](/data/tools.json). Cited pages are in [references.json](/data/references.json) under TOOLS_HW.",
    "",
    rows,
    "",
    links,
    "",
  ].join("\n");
}

function rearBumperMarkdown() {
  const source = REAR_BUMPER_SOURCE;
  const stages = REAR_BUMPER_STAGES.map((stage) =>
    [`### ${stage.title}`, "", ...stage.steps.map((step) => `- ${step}`), "", `Photos: ${stage.photos.join(", ")}.`].join("\n"),
  ).join("\n\n");
  const photos = table(
    ["#", "Photo", "Shows"],
    REAR_BUMPER_PHOTOS.map((photo) => [String(photo.n), link(photo.src.split("/").pop() ?? photo.src, photo.src), photo.caption]),
  );
  return [
    "## Rear bumper corner removal",
    "",
    `Guide with photos: ${link(REAR_BUMPER_PATH, REAR_BUMPER_PATH)}. Steps summarized from post #${source.postNumber} by ${source.author} in ${link(source.threadTitle, source.threadUrl)} on ${source.site}, ${source.posted} (${link("original post", source.postUrl)}). The photos are ${source.author}'s, hosted with credit. They are third-party and not covered by this site's MIT or CC BY 4.0 grants: ${link("notice", source.notice)}.`,
    "",
    REAR_BUMPER_SUMMARY,
    "",
    ...REAR_BUMPER_CAVEATS.map((caveat) => `- ${caveat}`),
    "",
    `Tools: ${REAR_BUMPER_TOOLS.join(", ")}.`,
    "",
    stages,
    "",
    `${REAR_BUMPER_BEHIND.text} Photos: ${REAR_BUMPER_BEHIND.photos.join(", ")}.`,
    "",
    REAR_BUMPER_REFIT,
    "",
    `${REAR_BUMPER_PARTS_NOTE} (${link("post #9", source.partsPostUrl)})`,
    "",
    "### Photos",
    "",
    photos,
    "",
    "Steps, captions, and source links as JSON: [rear-bumper.json](/data/rear-bumper.json).",
  ].join("\n");
}

function towProMarkdown() {
  const sources = TOW_PRO_SOURCES;
  const wires = table(
    ["Redarc", "Role", "Grenadier", "Note"],
    TOW_PRO_WIRES.map((row) => [row.redarc, row.role, row.vehicle, row.note]),
  );
  const stages = TOW_PRO_STAGES.map((stage) =>
    [
      `### ${stage.title}`,
      "",
      ...stage.steps.map((step) => `- ${step}`),
      ...(stage.figures.length > 0 ? ["", `Figures: ${stage.figures.join(", ")}.`] : []),
    ].join("\n"),
  ).join("\n\n");
  const figures = table(
    ["#", "Figure", "Shows"],
    TOW_PRO_FIGURES.map((figure) => [String(figure.n), link(figure.src.split("/").pop() ?? figure.src, figure.src), figure.caption]),
  );
  const related = TOW_PRO_RELATED.map((item) => `- ${link(item.label, item.href)}: ${item.note}`).join("\n");
  return [
    "## Redarc Tow-Pro Elite install",
    "",
    `Guide: ${link(TOW_PRO_PATH, TOW_PRO_PATH)}. Steps summarized from ${link(sources.master.title, sources.master.url)} on ${sources.site}, started by ${sources.master.starter}, ${sources.master.started}. Related threads: ${link(sources.trigger.title, sources.trigger.url)}, ${link(sources.diode.title, sources.diode.url)}, ${link(sources.link.title, sources.link.url)}, ${link(sources.linkNa.title, sources.linkNa.url)}. Forum posts stay with their authors and are not covered by this site's MIT or CC BY 4.0 grants. This page does not host forum photos.`,
    "",
    TOW_PRO_SUMMARY,
    "",
    ...TOW_PRO_CAVEATS.map((caveat) => `- ${caveat}`),
    "",
    `Parts: ${TOW_PRO_PARTS.join("; ")}.`,
    "",
    "Figure 1: cabin zones.",
    "",
    "### Wire mapping",
    "",
    wires,
    "",
    "Figure 2: factory pigtail to Tow-Pro Elite.",
    "",
    stages,
    "",
    `**${TOW_PRO_DIODE.title}.** ${TOW_PRO_DIODE.text}`,
    "",
    TOW_PRO_CHMSL,
    "",
    "### AU and rest of world",
    "",
    TOW_PRO_AU,
    "",
    "### Tow-Pro LINK",
    "",
    TOW_PRO_LINK,
    "",
    "### Figures",
    "",
    figures,
    "",
    "Figures 1–5 are original diagrams by this site, CC BY 4.0. Figures 6–7 are community wiring drawings, third-party, not covered by the MIT or CC BY 4.0 grants.",
    "",
    "### Related pages",
    "",
    related,
    "",
    "Steps, wire map, figures, and source links as JSON: [tow-pro.json](/data/tow-pro.json).",
  ].join("\n");
}

function towingMarkdown() {
  const bom = table(
    ["Code", "Name", "Cost", "Note"],
    BOM_ITEMS.map((item) => [
      item.code,
      item.name,
      item.minCost === item.maxCost ? `$${item.minCost}` : `$${item.minCost}–${item.maxCost}`,
      item.note,
    ]),
  );
  const blanks = FOUR_WIRE_BANNER.blanks.map((blank) => `- **${blank.id} — ${blank.label}.** ${blank.text}`).join("\n");
  const hookup = table(
    ["Curt", "Function", "Vehicle wire", "Notes"],
    VEHICLE_HOOKUP.rows.map((row) => [row.curt, row.fn, row.wire, row.notes]),
  );
  const socket = table(
    ["Output", "Terminal", "Status", "Note"],
    SOCKET_HOOKUP.map((row) => [row.output, row.terminal, row.status, row.note]),
  );
  const lines = table(
    ["Part", "Price"],
    DIY_LINES.map((line) => [line.part, line.price]),
  );

  return [
    sectionFrontmatter("towing"),
    "# Towing",
    "",
    "NA trucks built without the factory tow pack still have the lighting harness behind the right-rear quarter panel and a brake-controller pigtail under the rear passenger seat. Path A adds an OEM TRM (0x06BB) and codes it. Path B skips the TRM and uses an isolated aftermarket harness.",
    "",
    "Trailer-module, AU towing, interior electrical centre, and Redarc power drawings are in [Wiring](/wiring.md).",
    "",
    "## Parts",
    "",
    bom,
    "",
    "Full parts records, including source URLs: [bom.json](/data/bom.json).",
    "",
    "## ORGG 4-wire kit",
    "",
    FOUR_WIRE_BANNER.lede,
    "",
    FOUR_WIRE_BANNER.feed,
    "",
    blanks,
    "",
    ORGG_PRODUCT.summary,
    "",
    `Research date on the product facts: ${ORGG_PRODUCT.researched}. ${INSTALL_TIME}`,
    "",
    "### Vehicle hookup",
    "",
    VEHICLE_HOOKUP.where,
    "",
    VEHICLE_HOOKUP.flag,
    "",
    hookup,
    "",
    "### Socket",
    "",
    SOCKET_NOTE,
    "",
    socket,
    "",
    "### DIY parts",
    "",
    lines,
    "",
    "Parts lines, install steps, safety notes, and product-claim status are in [orgg-diy.json](/data/orgg-diy.json).",
    "",
    "Install footage: [towing media catalog](/research/media/towing-install-media-catalog.md), [condensed picks](/research/media/towing-media-picks.md).",
    "",
    rearBumperMarkdown(),
    "",
    towProMarkdown(),
    "",
  ].join("\n");
}

function audioMarkdown() {
  return [
    sectionFrontmatter("audio"),
    "# Audio",
    "",
    "Base and premium trucks share the door speakers and the amplifier in the Neusoft head unit. Premium adds a powered sub. Confirmed tap points are speaker-level. The HTML page is the level 1–3 walkthrough. The research notes are the long form:",
    "",
    `- ${link("Factory audio and tap points", "/research/audio/grenadier-audio-osint.md")}`,
    `- ${link("DIY and installer packages", "/research/audio/diy-audio-packages.md")}`,
    `- ${link("Upgrade workplan", "/research/audio/diy-audio-plan.md")}`,
    `- ${link("Install media catalog", "/research/media/audio-install-media-catalog.md")}`,
    `- ${link("Media picks", "/research/media/audio-media-picks.md")}`,
    `- ${link("YouTube picks", "/research/media/grenadier-stereo-youtube.md")}`,
    "",
  ].join("\n");
}

function wiringMarkdown() {
  const sections = WIRING_CATALOG.sections
    .map((section) => {
      const sheets = WIRING_CATALOG.sheets.filter((sheet) => sheet.sectionId === section.id);
      const lines = sheets
        .map((sheet) => {
          const where = [sheet.ph ? `PH-${sheet.ph}` : "", variantLabel(sheet), sheet.page > 1 ? `page ${sheet.page}` : ""]
            .filter(Boolean)
            .join(", ");
          return `- ${link(sheet.title, sheet.href)}${where ? ` (${where})` : ""}`;
        })
        .join("\n");
      return `## ${section.title}\n\n${lines}`;
    })
    .join("\n\n");

  return [
    sectionFrontmatter("wiring"),
    "# Wiring",
    "",
    `${WIRING_CATALOG.fileCount} community drawings copied from [${WIRING_CATALOG.repo}](${WIRING_CATALOG.treeUrl}) at \`${WIRING_CATALOG.sha}\` (${shortSha()}, ${WIRING_CATALOG.committedAt.slice(0, 10)}). Git history at that commit attributes every revision to koshari-dev (holto).`,
    "",
    "These sheets are community work derived from INEOS workshop material. This repository does not license them. They are outside the MIT grant and the CC BY 4.0 grant. The notice is [NOTICE.md](/diagrams/wiring/NOTICE.md). Structured records: [wiring.json](/data/wiring.json).",
    "",
    "LHD and RHD are drive side. SW is the station wagon and PU is the pick-up. Deep links are `/wiring/<slug>`.",
    "",
    sections,
    "",
  ].join("\n");
}

function referencesMarkdown() {
  const groups = Object.entries(REFERENCE_LABELS)
    .map(([cat, label]) => {
      const items = REFERENCES.filter((item) => item.cat === cat);
      const list = items.map((item) => `- ${item.id}. ${link(item.title, item.url)}`).join("\n");
      return `## ${label}\n\n${items.length} sources.\n\n${list}`;
    })
    .join("\n\n");

  return [
    sectionFrontmatter("references"),
    "# Sources",
    "",
    `${REFERENCES.length} external citations. Structured copy: [references.json](/data/references.json). The claims register and citation inventory under /research are validation notes and can lag this list.`,
    "",
    groups,
    "",
  ].join("\n");
}

const RENDERERS: Record<string, () => string> = {
  index: architectureMarkdown,
  architecture: architectureMarkdown,
  wiring: wiringMarkdown,
  heritage: heritageMarkdown,
  uds: udsMarkdown,
  tools: toolsMarkdown,
  towing: towingMarkdown,
  audio: audioMarkdown,
  references: referencesMarkdown,
};

export function renderSectionMarkdown(id: string): string | null {
  const render = RENDERERS[id];
  return render ? render() : null;
}
