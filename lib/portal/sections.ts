export const NAV_SECTIONS = [
  { href: "/architecture", label: "Architecture", match: ["/", "/architecture"] },
  { href: "/heritage", label: "Heritage", match: ["/heritage"] },
  { href: "/uds", label: "UDS", match: ["/uds"] },
  { href: "/tools", label: "Tools", match: ["/tools"] },
  { href: "/towing", label: "Towing", match: ["/towing"] },
  { href: "/audio", label: "Audio", match: ["/audio"] },
  { href: "/references", label: "Sources", match: ["/references"] },
] as const;

export const TAB_DESTINATIONS: Record<string, string> = {
  overview: "/",
  architecture: "/",
  heritage: "/heritage",
  uds: "/uds",
  ecosystem: "/tools",
  tools: "/tools",
  trm: "/towing",
  towing: "/towing",
  audio: "/audio",
  references: "/references",
  sources: "/references",
  studio: "/",
  e61labs: "/",
};

export const GUIDE_DESTINATIONS: Record<string, string> = {
  architecture: "/architecture",
  heritage: "/heritage",
  uds: "/uds",
  tools: "/tools",
  towing: "/towing",
  audio: "/audio",
  references: "/references",
};
