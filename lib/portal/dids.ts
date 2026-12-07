import type { UdsServiceKey } from "@/lib/portal/uds-sim";

export type DidRecord = {
  id: string;
  name: string;
  service: UdsServiceKey;
  note: string;
};

export const DIDS: DidRecord[] = [
  { id: "0xF190", name: "VIN", service: "read_vin", note: "UDS 0x22 DID 0xF190 reads the 17-character VIN without SecurityAccess." },
  { id: "0xF188", name: "ECU software version", service: "read_sw", note: "UDS 0x22 DID 0xF188 returns the ECU software version string." },
  { id: "0xF191", name: "ECU hardware version", service: "read_hw", note: "UDS 0x22 DID 0xF191 returns the ECU hardware version." },
  { id: "0xF101", name: "CAFD variant coding", service: "read_cafd", note: "UDS 0x22 DID 0xF101 is the variant coding descriptor. Seed-key is required before 0x2E writes." },
  { id: "0xF18C", name: "ECU serial number", service: "read_serial", note: "UDS 0x22 DID 0xF18C reads the ECU serial number." },
  { id: "0xF187", name: "Spare part number", service: "read_part", note: "UDS 0x22 DID 0xF187 reads the OEM spare part number." },
  { id: "0xF189", name: "Bootloader version", service: "read_boot", note: "UDS 0x22 DID 0xF189 reads the bootloader version, commonly 0307." },
  { id: "0xA10B", name: "TPMS sensor IDs", service: "read_tpms", note: "BCM 0x22 DID 0xA10B returns unencrypted TPMS sensor hex IDs via ISO-TP." },
  { id: "0x19", name: "ReadDTCInformation", service: "read_dtc", note: "UDS 0x19 02 09 reads active, pending, and confirmed DTCs. Un-gated." },
  { id: "0x14", name: "ClearDiagnosticInformation", service: "clear_dtc_seq", note: "Addressed 0x14 FF FF FF. Global 0x07DF clears are filtered by the ETGW." },
  { id: "0x27", name: "SecurityAccess", service: "sec_access", note: "0x27 seed-key gates 0x2E coding and 0x2F actuator overrides." },
  { id: "0x2E", name: "WriteDataByIdentifier", service: "sec_access", note: "Memory writes return NRC 0x33 until SecurityAccess succeeds." },
];
