import catalogJson from "@/lib/portal/wiring-catalog.json";

export type WiringKind = "workshop" | "schematic";
export type Drive = "LHD" | "RHD";
export type BodyStyle = "SW" | "PU";

export type WiringAuthor = {
  name: string;
  email: string;
  commits: number;
};

export type WiringSheet = {
  slug: string;
  title: string;
  filename: string;
  href: string;
  src: string;
  upstreamPath: string;
  upstreamUrl: string;
  kind: WiringKind;
  ph: string | null;
  sectionId: string;
  drive: Drive | null;
  body: BodyStyle | null;
  groupKey: string;
  page: number;
  width: number;
  height: number;
  bytes: number;
  optimized: boolean;
  modules: string[];
  buses: string[];
  keywords: string[];
};

export type WiringSection = {
  id: string;
  title: string;
  count: number;
};

export type WiringCatalog = {
  repo: string;
  sha: string;
  committedAt: string;
  importedAt: string;
  license: null;
  repoUrl: string;
  treeUrl: string;
  viewerUrl: string;
  forumUrl: string;
  authors: WiringAuthor[];
  bytesBefore: number;
  bytesAfter: number;
  fileCount: number;
  svgo: { note: string; keptOriginal: { file: string; reason: string }[] };
  renderFailures: { file: string; reason: string }[];
  sections: WiringSection[];
  sheets: WiringSheet[];
};

export const WIRING_CATALOG = catalogJson as WiringCatalog;

const ECU_MODULES: Record<string, string[]> = {
  BCM: ["BCM"],
  ETGW: ["ETGW"],
  TRM: ["TRM"],
  SCM: ["SCM"],
  "DME / DDE": ["DME", "DDE"],
  DME: ["DME"],
  DDE: ["DDE"],
  ESC: ["ESC"],
  EHPS: ["EHPS"],
  PDC: ["PDC"],
  RVC: ["RVC"],
  FCM: ["FCM"],
  HU: ["HU"],
  TTC: ["TTC"],
  ACM: ["ACM"],
  CCU: ["CCU"],
  EGS: ["EGS"],
  GWS: ["GWS"],
};

const BUS_TAGS: Record<string, string[]> = {
  dlc: ["dcan", "lin"],
  etgw: ["etgw"],
  facan: ["facan", "lpcan", "flexray"],
  chcan: ["chcan"],
  bodycan: ["bodycan", "hmi"],
  lin: ["lin"],
};

const BY_SLUG = new Map(WIRING_CATALOG.sheets.map((sheet) => [sheet.slug, sheet]));
const BY_FILE = new Map(WIRING_CATALOG.sheets.map((sheet) => [sheet.filename, sheet]));

export function sheetBySlug(slug: string): WiringSheet | undefined {
  return BY_SLUG.get(slug);
}

export function sheetByFilename(filename: string): WiringSheet | undefined {
  return BY_FILE.get(filename);
}

export function sectionById(id: string): WiringSection | undefined {
  return WIRING_CATALOG.sections.find((section) => section.id === id);
}

export function shortSha(sha = WIRING_CATALOG.sha): string {
  return sha.slice(0, 7);
}

export function variantLabel(sheet: WiringSheet): string {
  const drive = sheet.drive === "LHD" ? "LHD" : sheet.drive === "RHD" ? "RHD" : "";
  const body = sheet.body === "SW" ? "wagon" : sheet.body === "PU" ? "pick-up" : "";
  return [drive, body].filter(Boolean).join(" ");
}

export function sheetsForEcu(acronym: string): WiringSheet[] {
  const ids = ECU_MODULES[acronym] ?? [acronym];
  return rank(WIRING_CATALOG.sheets.filter((sheet) => sheet.modules.some((id) => ids.includes(id))));
}

export function sheetsForBus(key: string): WiringSheet[] {
  const tags = busTags(key);
  return rank(WIRING_CATALOG.sheets.filter((sheet) => sheet.buses.some((bus) => tags.includes(bus))));
}

export function sheetMatchesBus(sheet: WiringSheet, key: string): boolean {
  const tags = busTags(key);
  return sheet.buses.some((bus) => tags.includes(bus));
}

function busTags(key: string): string[] {
  return BUS_TAGS[key] ?? [key];
}

export type WiringVariant = {
  key: string;
  label: string;
  sheets: WiringSheet[];
};

export type WiringGroup = {
  key: string;
  title: string;
  sectionId: string;
  ph: string | null;
  variants: WiringVariant[];
};

export function groupSheets(sheets: WiringSheet[]): WiringGroup[] {
  const groups = new Map<string, WiringSheet[]>();
  for (const sheet of sheets) {
    const list = groups.get(sheet.groupKey) ?? [];
    list.push(sheet);
    groups.set(sheet.groupKey, list);
  }
  return [...groups.values()].map((list) => {
    const ordered = rank(list);
    const first = ordered[0];
    const variants = new Map<string, WiringSheet[]>();
    for (const sheet of ordered) {
      const key = `${sheet.drive ?? ""}|${sheet.body ?? ""}`;
      const pages = variants.get(key) ?? [];
      pages.push(sheet);
      variants.set(key, pages);
    }
    return {
      key: first.groupKey,
      title: first.title,
      sectionId: first.sectionId,
      ph: first.ph,
      variants: [...variants.entries()].map(([key, pages]) => ({
        key,
        label: variantLabel(pages[0]) || (pages.length > 1 ? `${pages.length} pages` : "Sheet"),
        sheets: rank(pages),
      })),
    };
  });
}

export function groupOf(sheet: WiringSheet): WiringGroup {
  const siblings = WIRING_CATALOG.sheets.filter((item) => item.groupKey === sheet.groupKey);
  return groupSheets(siblings)[0];
}

function rank(sheets: WiringSheet[]): WiringSheet[] {
  return [...sheets].sort((a, b) => score(a) - score(b) || a.filename.localeCompare(b.filename));
}

function score(sheet: WiringSheet): number {
  const kind = sheet.kind === "workshop" ? 0 : 1;
  const drive = sheet.drive === "LHD" ? 0 : sheet.drive === "RHD" ? 1 : 2;
  const body = sheet.body === "SW" ? 0 : sheet.body === "PU" ? 1 : 2;
  return kind * 1000 + drive * 100 + body * 10 + sheet.page;
}

export function sheetSearchText(sheet: WiringSheet): string {
  const section = sectionById(sheet.sectionId);
  return [
    sheet.title,
    sheet.filename,
    sheet.ph ? `PH-${sheet.ph}` : "",
    sheet.drive ?? "",
    sheet.body ?? "",
    sheet.body === "SW" ? "wagon" : "",
    sheet.body === "PU" ? "pickup pick-up quartermaster" : "",
    sheet.modules.join(" "),
    sheet.keywords.join(" "),
    section?.title ?? "",
    sheet.kind,
  ]
    .join(" ")
    .toLowerCase();
}
