import { BOM_ITEMS } from "@/lib/portal/bom";
import { DIDS } from "@/lib/portal/dids";
import { ECU_LIST } from "@/lib/portal/ecus";
import { ORGG_DIY_SEARCH } from "@/lib/portal/orgg-diy";
import { REAR_BUMPER_SEARCH } from "@/lib/portal/rear-bumper";
import { TOW_PRO_SEARCH } from "@/lib/portal/tow-pro";
import { WIRING_CATALOG, sheetSearchText, variantLabel } from "@/lib/portal/wiring";

export type SearchHit = {
  type: string;
  title: string;
  sub: string;
  href: string;
};

function matches(query: string, ...fields: string[]) {
  if (!query) return true;
  return fields.some((field) => field.toLowerCase().includes(query));
}

export function searchPortal(raw: string, limit = 12): SearchHit[] {
  const query = raw.toLowerCase().trim();
  const results: SearchHit[] = [];

  for (const ecu of ECU_LIST) {
    if (matches(query, ecu.acronym, ecu.name, ecu.req, ecu.res, ecu.notes, ecu.bus)) {
      results.push({
        type: "ECU Node",
        title: `${ecu.acronym} — ${ecu.name} (${ecu.req} / ${ecu.res})`,
        sub: `${ecu.bus} • ${ecu.notes}`,
        href: `/architecture?ecu=${encodeURIComponent(ecu.acronym)}#ecuTablePanel`,
      });
    }
  }

  for (const did of DIDS) {
    if (matches(query, did.id, did.name, did.note, did.service)) {
      results.push({
        type: "UDS DID",
        title: `${did.id} — ${did.name}`,
        sub: did.note,
        href: `/architecture?ecu=${encodeURIComponent("BCM")}&service=${did.service}#ecuTablePanel`,
      });
    }
  }

  for (const item of [...ORGG_DIY_SEARCH, ...REAR_BUMPER_SEARCH, ...TOW_PRO_SEARCH]) {
    if (matches(query, item.title, item.sub, item.keywords)) {
      results.push({ type: item.type, title: item.title, sub: item.sub, href: item.href });
    }
  }

  for (const item of BOM_ITEMS) {
    if (matches(query, item.name, item.note, item.code)) {
      results.push({
        type: "Tow / TRM Hardware",
        title: `Item ${item.code}: ${item.name}`,
        sub: item.note,
        href: "/towing#bom",
      });
    }
  }

  const sheetHits: SearchHit[] = [];
  if (query) {
    for (const sheet of WIRING_CATALOG.sheets) {
      if (!sheetSearchText(sheet).includes(query)) continue;
      const where = [sheet.ph ? `PH-${sheet.ph}` : "Schematic", variantLabel(sheet)].filter(Boolean).join(" · ");
      sheetHits.push({
        type: "Wiring sheet",
        title: sheet.title,
        sub: where,
        href: sheet.href,
      });
    }
  }

  if (sheetHits.length === 0) return results.slice(0, limit);
  const sheetSlots = Math.min(sheetHits.length, Math.max(4, limit - results.length));
  const otherSlots = Math.max(0, limit - sheetSlots);
  return [...results.slice(0, otherSlots), ...sheetHits.slice(0, sheetSlots)];
}
