import { BOM_ITEMS } from "@/lib/portal/bom";
import { BUS_DETAILS } from "@/lib/portal/buses";
import { DIDS } from "@/lib/portal/dids";
import { ECU_LIST } from "@/lib/portal/ecus";
import { FLASH_STEPS } from "@/lib/portal/flash-steps";
import {
  CONVERTER_ALTS,
  DIY_LINES,
  DIY_PRESETS,
  DIY_REFERENCE,
  FOUR_WIRE_BANNER,
  INSTALL_STEPS,
  INSTALL_TIME,
  INSTALL_TOOLS,
  LEGALITY_NOTE,
  NONAME_RULES,
  ORGG_DIY_MODE_ID,
  ORGG_PRODUCT,
  ORGG_SCHEMATIC,
  ORGG_SCHEMATIC_LEGEND,
  SAFETY_NOTES,
  SOCKET_HOOKUP,
  SOCKET_NOTE,
  VEHICLE_HOOKUP,
  WARRANTY_NOTE,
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
  TOW_PRO_STAGES,
  TOW_PRO_SUMMARY,
  TOW_PRO_WIRES,
  TOW_PRO_FIGURES,
} from "@/lib/portal/tow-pro";
import { REFERENCES } from "@/lib/portal/references";
import { TOOL_MATRIX } from "@/lib/portal/tools";
import { buildUdsFrame, UDS_SERVICES } from "@/lib/portal/uds-sim";
import { WIRING_CATALOG, shortSha } from "@/lib/portal/wiring";

export type CatalogFile = {
  file: string;
  title: string;
  description: string;
};

export const CATALOGS: CatalogFile[] = [
  {
    file: "ecus.json",
    title: "ECUs",
    description: "Sixteen modules with acronym, name, diagnostic request ID, response ID, bus, and notes.",
  },
  {
    file: "buses.json",
    title: "Buses",
    description: "DLC (D-CAN), ETGW, powertrain (FA-CAN, LP-CAN, FlexRay), CHCAN, BodyCAN plus HMI-CAN, and LIN, per the Dec 2026 workshop topology sheets. The OBD-II DLC bitrate is confirmed at 500 kbps. Internal bus rates come from the Magna V0.29 topology drawing and have not been measured.",
  },
  {
    file: "uds.json",
    title: "UDS services and DIDs",
    description: "Service catalog with example frames addressed to the BCM, plus identification DIDs.",
  },
  {
    file: "flash-steps.json",
    title: "Flash steps",
    description: "Eight-step programming sequence. Example traces use the DME address 0x0692 / 0x0612.",
  },
  {
    file: "bom.json",
    title: "Tow parts",
    description: "Tow and brake-controller parts with cost ranges and source URLs. Builder checkboxes are omitted.",
  },
  {
    file: "orgg-diy.json",
    title: "ORGG 4-wire DIY kit",
    description: "ORGG-TW1 product facts, DIY parts lines, vehicle and socket hookup, and install notes.",
  },
  {
    file: "rear-bumper.json",
    title: "Rear bumper corner removal",
    description: "Right rear corner removal steps, tools, caveats, and 14 captioned photos. Photos are third-party (forum user andremacd), hosted with credit, not covered by the MIT or CC BY 4.0 grants.",
  },
  {
    file: "tow-pro.json",
    title: "Redarc Tow-Pro Elite install",
    description: "NA factory-tow Tow-Pro Elite steps, wire map, diode notes, original diagrams, AU/RoW and LINK callouts. Summarized from The INEOS Forum. Forum posts are third-party and not covered by the MIT or CC BY 4.0 grants.",
  },
  {
    file: "tools.json",
    title: "Diagnostic tools",
    description: "Comparison of dealer, aftermarket, and open-source tools: role, protocol layer, license, and fit.",
  },
  {
    file: "references.json",
    title: "Sources",
    description: "External citations with id, category (CAN_UDS, TOOLS_HW, TOWING), title, and URL.",
  },
  {
    file: "wiring.json",
    title: "Wiring sheets",
    description: `${WIRING_CATALOG.fileCount} community schematics and workshop sheets from koshari-dev/grenwiring-svg at ${shortSha()}. Third-party material, not covered by the MIT or CC BY 4.0 grants.`,
  },
];

const EXAMPLE_ECU = ECU_LIST.find((ecu) => ecu.acronym === "BCM") ?? ECU_LIST[0];

function catalogBody(file: string): unknown {
  switch (file) {
    case "ecus.json":
      return {
        id: "ecus",
        title: "ECU diagnostic addresses",
        html: "/architecture",
        records: ECU_LIST,
      };
    case "buses.json":
      return {
        id: "buses",
        title: "Buses",
        html: "/architecture",
        records: BUS_DETAILS,
      };
    case "uds.json":
      return {
        id: "uds",
        title: "UDS services and DIDs",
        html: "/uds",
        exampleEcu: EXAMPLE_ECU.acronym,
        exampleRequestId: EXAMPLE_ECU.req,
        exampleResponseId: EXAMPLE_ECU.res,
        frameNote:
          "exampleFrame is addressed to the example ECU. read_tpms is BCM-only. For another module, substitute req and res from ecus.json.",
        services: UDS_SERVICES.map((service) => {
          const built = buildUdsFrame(EXAMPLE_ECU, service.key);
          return { key: service.key, label: service.label, note: built.note, exampleFrame: built.frame };
        }),
        dids: DIDS,
      };
    case "flash-steps.json":
      return {
        id: "flash-steps",
        title: "Flashing sequence",
        html: "/uds",
        exampleRequestId: "0x0692",
        exampleResponseId: "0x0612",
        records: FLASH_STEPS,
      };
    case "bom.json":
      return {
        id: "bom",
        title: "Tow parts",
        html: "/towing",
        records: BOM_ITEMS.map(({ id, code, name, url, note, minCost, maxCost }) => ({
          id,
          code,
          name,
          url,
          note,
          minCost,
          maxCost,
        })),
      };
    case "orgg-diy.json":
      return {
        id: "orgg-diy",
        title: "ORGG 4-wire DIY kit",
        html: "/towing",
        modeId: ORGG_DIY_MODE_ID,
        fourWire: FOUR_WIRE_BANNER,
        product: ORGG_PRODUCT,
        diyReference: DIY_REFERENCE,
        lines: DIY_LINES,
        presets: DIY_PRESETS,
        converterAlts: CONVERTER_ALTS,
        nonameRules: NONAME_RULES,
        vehicleHookup: VEHICLE_HOOKUP,
        socketHookup: SOCKET_HOOKUP,
        socketNote: SOCKET_NOTE,
        installTools: INSTALL_TOOLS,
        installSteps: INSTALL_STEPS,
        installTime: INSTALL_TIME,
        safetyNotes: SAFETY_NOTES,
        warrantyNote: WARRANTY_NOTE,
        legalityNote: LEGALITY_NOTE,
        schematic: ORGG_SCHEMATIC,
        schematicLegend: ORGG_SCHEMATIC_LEGEND,
      };
    case "tools.json":
      return {
        id: "tools",
        title: "Diagnostic tools",
        html: "/tools",
        records: TOOL_MATRIX,
      };
    case "references.json":
      return {
        id: "references",
        title: "Sources",
        html: "/references",
        categories: {
          CAN_UDS: "Diagnostics, CAN, and UDS",
          TOOLS_HW: "Scan tools and hardware",
          TOWING: "Towing and trailer wiring",
        },
        records: REFERENCES,
      };
    case "rear-bumper.json":
      return {
        id: "rear-bumper",
        title: "Rear bumper corner removal",
        html: REAR_BUMPER_PATH,
        source: REAR_BUMPER_SOURCE,
        license: "Step text: summary by this site, CC BY 4.0. Photos: third-party, property of their author, not covered by the MIT or CC BY 4.0 grants.",
        summary: REAR_BUMPER_SUMMARY,
        caveats: REAR_BUMPER_CAVEATS,
        tools: REAR_BUMPER_TOOLS,
        stages: REAR_BUMPER_STAGES,
        behind: REAR_BUMPER_BEHIND,
        refit: REAR_BUMPER_REFIT,
        partsNote: REAR_BUMPER_PARTS_NOTE,
        photos: REAR_BUMPER_PHOTOS,
      };
    case "tow-pro.json":
      return {
        id: "tow-pro",
        title: "Redarc Tow-Pro Elite install",
        html: TOW_PRO_PATH,
        source: TOW_PRO_SOURCES,
        license:
          "Step text and original figures 1–5: this site, CC BY 4.0. Forum posts and photos: third-party, property of their authors, not covered by the MIT or CC BY 4.0 grants. This catalog does not host forum photos. Figures 6–7 are community wiring drawings, third-party, not covered by those grants.",
        summary: TOW_PRO_SUMMARY,
        caveats: TOW_PRO_CAVEATS,
        parts: TOW_PRO_PARTS,
        wires: TOW_PRO_WIRES,
        figures: TOW_PRO_FIGURES,
        stages: TOW_PRO_STAGES,
        diode: TOW_PRO_DIODE,
        chmsl: TOW_PRO_CHMSL,
        auRow: TOW_PRO_AU,
        link: TOW_PRO_LINK,
        related: TOW_PRO_RELATED,
      };
    case "wiring.json":
      return {
        id: "wiring",
        title: "Wiring sheets",
        html: "/wiring",
        license: "Third-party. Not covered by the MIT or CC BY 4.0 grants in this repository.",
        upstream: {
          repo: WIRING_CATALOG.repo,
          sha: WIRING_CATALOG.sha,
          url: WIRING_CATALOG.treeUrl,
          viewer: WIRING_CATALOG.viewerUrl,
          authors: WIRING_CATALOG.authors,
        },
        notice: "/diagrams/wiring/NOTICE.md",
        sections: WIRING_CATALOG.sections,
        records: WIRING_CATALOG.sheets.map((sheet) => ({
          slug: sheet.slug,
          title: sheet.title,
          href: sheet.href,
          src: sheet.src,
          upstreamUrl: sheet.upstreamUrl,
          kind: sheet.kind,
          ph: sheet.ph,
          sectionId: sheet.sectionId,
          drive: sheet.drive,
          body: sheet.body,
          page: sheet.page,
          modules: sheet.modules,
          buses: sheet.buses,
        })),
      };
    default:
      return null;
  }
}

export function catalogResponseBody(file: string): unknown | null {
  return catalogBody(file);
}
