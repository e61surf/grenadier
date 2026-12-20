export const LLMS_PATH = "/llms.txt";

export type AgentSection = {
  id: string;
  htmlPath: string;
  markdownPath: string;
  title: string;
  description: string;
};

export const HOME_SECTION: AgentSection = {
  id: "index",
  htmlPath: "/",
  markdownPath: "/index.md",
  title: "Architecture",
  description:
    "How the OBD-II port, the ETGW, and the domain buses fit together, plus the ECU request and response IDs.",
};

export const SECTIONS: AgentSection[] = [
  {
    id: "architecture",
    htmlPath: "/architecture",
    markdownPath: "/architecture.md",
    title: "Architecture",
    description: HOME_SECTION.description,
  },
  {
    id: "wiring",
    htmlPath: "/wiring",
    markdownPath: "/wiring.md",
    title: "Wiring",
    description:
      "Community schematics and workshop wiring sheets, pinned from koshari-dev/grenwiring-svg. Third-party drawings, not covered by the MIT or CC BY 4.0 grants.",
  },
  {
    id: "heritage",
    htmlPath: "/heritage",
    markdownPath: "/heritage.md",
    title: "Heritage",
    description:
      "Why BMW diagnostic tools do not open a session, and how Grenadier configuration compares with Defender L663 and BMW G-series.",
  },
  {
    id: "uds",
    htmlPath: "/uds",
    markdownPath: "/uds.md",
    title: "UDS",
    description:
      "Which services are open, which need security access, the identification DIDs, and the eight flashing steps.",
  },
  {
    id: "tools",
    htmlPath: "/tools",
    markdownPath: "/tools.md",
    title: "Tools",
    description: "Dealer, aftermarket, and open-source diagnostic tools, and what each can do on this vehicle.",
  },
  {
    id: "towing",
    htmlPath: "/towing",
    markdownPath: "/towing.md",
    title: "Towing",
    description: "Trailer wiring without the factory tow pack, the parts list, the ORGG 4-wire DIY kit, and the Redarc Tow-Pro install on factory-tow NA trucks.",
  },
  {
    id: "audio",
    htmlPath: "/audio",
    markdownPath: "/audio.md",
    title: "Audio",
    description: "Factory audio and three speaker-level upgrade levels. Package detail lives in the linked research notes.",
  },
  {
    id: "references",
    htmlPath: "/references",
    markdownPath: "/references.md",
    title: "Sources",
    description: "External citations used by the site, grouped as CAN_UDS, TOOLS_HW, and TOWING.",
  },
];

const BY_ID = new Map<string, AgentSection>([HOME_SECTION, ...SECTIONS].map((section) => [section.id, section]));
const BY_HTML = new Map<string, AgentSection>([HOME_SECTION, ...SECTIONS].map((section) => [section.htmlPath, section]));
const BY_MARKDOWN = new Map<string, AgentSection>(
  [HOME_SECTION, ...SECTIONS].map((section) => [section.markdownPath, section]),
);

export function sectionById(id: string): AgentSection | undefined {
  return BY_ID.get(id);
}

export function sectionByHtmlPath(pathname: string): AgentSection | undefined {
  return BY_HTML.get(pathname);
}

export function sectionByMarkdownPath(pathname: string): AgentSection | undefined {
  return BY_MARKDOWN.get(pathname);
}

export function alternateLink(markdownPath: string): string {
  return `<${markdownPath}>; rel="alternate"; type="text/markdown", <${LLMS_PATH}>; rel="describedby"`;
}

export function markdownLink(htmlPath: string): string {
  return `<${htmlPath}>; rel="canonical", <${LLMS_PATH}>; rel="describedby"`;
}

export function describedByLink(): string {
  return `<${LLMS_PATH}>; rel="describedby"`;
}

export function markdownAlternate(markdownPath: string) {
  return {
    types: {
      "text/markdown": markdownPath,
    },
  };
}
