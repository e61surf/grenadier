import { CATALOGS } from "@/lib/agent/records";
import { SECTIONS } from "@/lib/agent/paths";

type ResearchLink = { href: string; title: string; note: string };

const RESEARCH: ResearchLink[] = [
  {
    href: "/research/README.md",
    title: "Research library",
    note: "Map of the notes below. Start here only if the section list did not name a file.",
  },
  {
    href: "/research/osint-findings.md",
    title: "OSINT findings",
    note: "Open-source findings, confidence, and conflict flags for the control systems.",
  },
  {
    href: "/research/claims-register.md",
    title: "Claims register",
    note: "Long. One claim at a time: wording, support, and status. Do not load it as a site dump.",
  },
  {
    href: "/research/citations.md",
    title: "Citation inventory",
    note: "External URLs and a link-health spot check. The live list is /data/references.json.",
  },
  {
    href: "/docs/ineos_grenadier_diagnostics_architecture.md",
    title: "Architecture essay",
    note: "Long-form writeup. ECU IDs and gateway attribution can lag /architecture.md and /data/ecus.json.",
  },
  {
    href: "/diagrams/README.md",
    title: "Diagram provenance",
    note: "Which drawings are original and which are linked community SVGs.",
  },
  {
    href: "/research/audio/grenadier-audio-osint.md",
    title: "Factory audio OSINT",
    note: "Head unit, speakers, and confirmed speaker-level tap points.",
  },
  {
    href: "/research/audio/diy-audio-packages.md",
    title: "Audio packages",
    note: "DIY and installer packages for the three upgrade levels.",
  },
  {
    href: "/research/audio/diy-audio-plan.md",
    title: "Audio workplan",
    note: "Short plan for the audio upgrade notes.",
  },
  {
    href: "/research/media/audio-install-media-catalog.md",
    title: "Audio install media",
    note: "Catalog of install videos and photos. Link-out only.",
  },
  {
    href: "/research/media/audio-media-picks.md",
    title: "Audio media picks",
    note: "Short list of the audio install media.",
  },
  {
    href: "/research/media/grenadier-stereo-youtube.md",
    title: "Stereo YouTube picks",
    note: "YouTube DIY and install videos for the stereo.",
  },
  {
    href: "/research/media/towing-install-media-catalog.md",
    title: "Towing install media",
    note: "Catalog of tow-wiring install videos and photos. Link-out only.",
  },
  {
    href: "/research/media/towing-media-picks.md",
    title: "Towing media picks",
    note: "Short list of the towing install media.",
  },
];

const SOURCE_NOTES: ResearchLink[] = [
  {
    href: "/research/sources/haberl-gateway-supplier-bulletin.md",
    title: "Haberl gateway bulletin",
    note: "Supplier bulletin on entry and gateway hardware.",
  },
  {
    href: "/research/sources/etas-grade-x-cloud.md",
    title: "Bosch Grade-X",
    note: "Dealer diagnostic cloud path.",
  },
  {
    href: "/research/sources/desert-rose-grenadier-obd2.md",
    title: "Desert Rose",
    note: "Dieter Reuter's Grenadier OBD2 app.",
  },
  {
    href: "/research/sources/agile-offroad-avd.md",
    title: "Agile Offroad AVD",
    note: "Aftermarket coding suite.",
  },
  {
    href: "/research/sources/pelican-grenadier-pids.md",
    title: "OBDb INEOS PIDs",
    note: "Former Pelican Grenadier PID page now redirects to the OBDb GitHub search. No Grenadier parameter repository yet.",
  },
  {
    href: "/research/sources/red-noland-powertrain-part4.md",
    title: "Red Noland powertrain",
    note: "Powertrain deep dive. Electronics claims need a separate source.",
  },
  {
    href: "/research/sources/koshari-dev-grenwiring-svg.md",
    title: "grenwiring-svg",
    note: "Upstream community wiring repo. Sheets are vendored under /wiring with attribution and are not covered by this site's MIT or CC BY 4.0 grants.",
  },
  {
    href: "/research/sources/fuseboxinfo-grenadier-2023.md",
    title: "FuseBoxInfo",
    note: "2023 fuse assignment aggregator.",
  },
  {
    href: "/research/sources/ineos-forum-na-trailer-brake.md",
    title: "NA trailer brake thread",
    note: "Forum master thread for the brake-controller install.",
  },
  {
    href: "/research/sources/ineos-forum-tow-pro-link.md",
    title: "Tow-Pro LINK threads",
    note: "Forum notes on the Tow-Pro LINK and why it is not plug-and-play on NA Grenadiers.",
  },
];

function list(items: ResearchLink[]) {
  return items.map((item) => `- [${item.title}](${item.href}): ${item.note}`).join("\n");
}

export function renderLlmsTxt(): string {
  const sections = SECTIONS.map((section) => `- [${section.title}](${section.markdownPath}): ${section.description}`).join(
    "\n",
  );
  const records = CATALOGS.map((catalog) => `- [${catalog.title}](/data/${catalog.file}): ${catalog.description}`).join("\n");

  return [
    "# Grenadier Technical Reference",
    "",
    "> Independent Filbey & Associates / e61 Labs technical reference for the INEOS Grenadier: multiplex architecture, UDS, towing, and audio. Not affiliated with INEOS Automotive.",
    "",
    "Read this file, then fetch one link. Section notes are markdown. Record catalogs are JSON. Research notes are longer and can lag the catalogs; when they disagree, use the JSON and the section note.",
    "",
    "The site root `/` is the architecture section. Its markdown alternate is [/index.md](/index.md), the same note as [/architecture.md](/architecture.md). Send `Accept: text/markdown` to a section URL to receive that note without adding `.md`.",
    "",
    "Search the catalogs with [/data/search?q=](/data/search?q=). Replace the empty query. One request returns every ECU, DID, tow-part, ORGG, guide, and wiring-sheet hit, unlike the on-page box which shows 12.",
    "",
    "## Sections",
    "",
    sections,
    "",
    "## Records",
    "",
    records,
    "",
    "## Research",
    "",
    list(RESEARCH),
    "",
    "## Source notes",
    "",
    list(SOURCE_NOTES),
    "",
  ].join("\n");
}
