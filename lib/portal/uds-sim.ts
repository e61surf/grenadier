import { ECU_LIST } from "@/lib/portal/ecus";

export type Ecu = (typeof ECU_LIST)[number];

export const UDS_SERVICES = [
  { key: "read_vin", label: "0x22 F1 90 — Read VIN (Un-gated)" },
  { key: "read_sw", label: "0x22 F1 88 — Read ECU Software Version (Un-gated)" },
  { key: "read_hw", label: "0x22 F1 91 — Read ECU Hardware Version (Un-gated)" },
  { key: "read_cafd", label: "0x22 F1 01 — Read CAFD Variant Coding Descriptor" },
  { key: "read_serial", label: "0x22 F1 8C — Read ECU Serial Number" },
  { key: "read_part", label: "0x22 F1 87 — Read OEM Spare Part Number" },
  { key: "read_boot", label: "0x22 F1 89 — Read Bootloader Version (e.g., 0307)" },
  { key: "read_tpms", label: "0x22 [TPMS DID] — Extract Internal TPMS Hex IDs (ISO-TP Multi-Frame)" },
  { key: "read_dtc", label: "0x19 02 09 — Read Active/Pending/Confirmed DTCs" },
  { key: "clear_dtc_seq", label: "0x14 FF FF FF — Addressed Sequential DTC Clear (Required!)" },
  { key: "clear_dtc_bcast", label: "0x07DF Broadcast 0x14 FF FF FF — Blocked by ETGW Demo" },
  { key: "sec_access", label: "0x10 03 + 0x27 01/02 + 0x2E — Extended Session & Seed-Key Write" },
] as const;

export type UdsServiceKey = (typeof UDS_SERVICES)[number]["key"];

export function isUdsService(value: string | undefined): value is UdsServiceKey {
  return UDS_SERVICES.some((service) => service.key === value);
}

export function buildUdsFrame(ecu: Ecu, service: string): { frame: string; note: string } {
  const reqClean = ecu.req.replace("0x0", "");

  if (service === "read_vin") {
    return {
      frame: `cansend can0 ${reqClean}#0322F19000000000\n# RX (${ecu.res}): 10 14 62 F1 90 53 43 36 (ISO-TP First Frame)\n# TX (${ecu.req}): 30 00 00 00 00 00 00 00 (Flow Control)\n# RX (${ecu.res}): 21 47 4D 32 5A 55 32 52 ...`,
      note: "UDS Service 0x22 DID 0xF190 reads the 17-character Vehicle Identification Number across ISO-TP multi-frame segmentation without requiring 0x27 SecurityAccess.",
    };
  }
  if (service === "read_sw") {
    return {
      frame: `cansend can0 ${reqClean}#0322F18800000000\n# RX (${ecu.res}): 10 0B 62 F1 88 00 00 00\n# RX (${ecu.res}): 21 03 25 00 19 20 00 00`,
      note: "UDS 0x22 DID 0xF188 returns the ECU Software Version (e.g., SW 00 00 00 03 25 00 19 20). Useful on TRM (0x06BB) to record software revision before/after field work.",
    };
  }
  if (service === "read_hw") {
    return {
      frame: `cansend can0 ${reqClean}#0322F19100000000\n# RX (${ecu.res}): 10 0B 62 F1 91 00 00 00\n# RX (${ecu.res}): 21 27 31 00 00 40 00 00`,
      note: "UDS 0x22 DID 0xF191 returns the physical ECU Hardware Version (e.g., EE 00 00 00 27 31 00 00 40).",
    };
  }
  if (service === "read_cafd") {
    return {
      frame: `cansend can0 ${reqClean}#0322F10100000000\n# RX (${ecu.res}): 10 0E 62 F1 01 [CAFD Variant Bytes]`,
      note: "UDS 0x22 DID 0xF101 reads the BMW/AUTOSAR-derived CAFD (Coding Application File Description) variant coding descriptor.",
    };
  }
  if (service === "read_serial") {
    return {
      frame: `cansend can0 ${reqClean}#0322F18C00000000\n# RX (${ecu.res}): 10 0D 62 F1 8C [ASCII Serial Number]`,
      note: "UDS 0x22 DID 0xF18C polls the factory ECU Serial Number openly across the ETGW.",
    };
  }
  if (service === "read_part") {
    return {
      frame: `cansend can0 ${reqClean}#0322F18700000000\n# RX (${ecu.res}): 10 0C 62 F1 87 [OEM Spare Part #]`,
      note: "UDS 0x22 DID 0xF187 extracts the INEOS / Bosch OEM Spare Part Number.",
    };
  }
  if (service === "read_boot") {
    return {
      frame: `cansend can0 ${reqClean}#0322F18900000000\n# RX (${ecu.res}): 07 62 F1 89 30 33 30 37 ("0307")`,
      note: "UDS 0x22 DID 0xF189 reads the AUTOSAR Bootloader Version (commonly 0307 across Bosch/Magna nodes).",
    };
  }
  if (service === "read_tpms") {
    return {
      frame: `cansend can0 681#0322A10B00000000\n# Target: BCM (0x0681 -> 0x0601)\n# RX (0x0601): 10 16 62 A1 0B [FL_ID] [FR_ID]\n# TX (0x0681): 30 00 00 00 00 00 00 00\n# RX (0x0601): 21 [RL_ID] [RR_ID] [SPARE_ID]`,
      note: "Discovered by Dieter Reuter (Desert Rose): polling unencrypted BCM (0x0681) memory tables via ISO-TP extracts active 32-bit hex TPMS IDs for cloning onto programmable stems.",
    };
  }
  if (service === "read_dtc") {
    return {
      frame: `cansend can0 ${reqClean}#0419020900000000\n# RX (${ecu.res}): 10 0F 59 02 09 [DTC_High] [DTC_Mid] [DTC_Low] [Status]`,
      note: "UDS Service 0x19 sub-function 02 with status mask 0x09 extracts active, pending, and confirmed fault codes without authentication.",
    };
  }
  if (service === "clear_dtc_seq") {
    return {
      frame: `cansend can0 ${reqClean}#0414FFFFFF000000\n# WAIT FOR POSITIVE ACK BEFORE NEXT MODULE:\n# RX (${ecu.res}): 01 54 00 00 00 00 00 00 (Positive Clear ACK)`,
      note: `MANDATORY PATTERN: Because the ETGW filters broadcast 0x14 clears, your state machine must send 0x14 FF FF FF to ${ecu.req} and block until 0x54 arrives from ${ecu.res}.`,
    };
  }
  if (service === "clear_dtc_bcast") {
    return {
      frame: `cansend can0 7DF#0414FFFFFF000000\n# WARNING: Filtered / dropped by ETGW (0x0682)!\n# Peripheral slave ECUs on BodyCAN & CHCAN ignore 0x07DF clear frames.`,
      note: "Global broadcast (0x07DF) clear commands fail to clear latched faults across peripheral modules behind the ETGW firewall.",
    };
  }
  return {
    frame: `cansend can0 ${reqClean}#0210030000000000  # 1. Extended Session\ncansend can0 ${reqClean}#0227010000000000  # 2. Request Seed\n# RX (${ecu.res}): 06 67 01 [4-Byte Seed]\ncansend can0 ${reqClean}#062702[4-Byte Key] # 3. Send Computed Key\ncansend can0 ${reqClean}#10092E[DID][Bytes] # 4. Write Variant Coding`,
    note: "Writing variant coding (0x2E) or resetting service reminders requires solving the 0x27 Seed-Key exchange; unauthenticated writes return 7F 2E 33 (Security Access Denied).",
  };
}
