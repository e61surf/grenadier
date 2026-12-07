export const FLASH_STEPS = [
  {
    "step": 1,
    "service": "UDS 0x10 02",
    "title": "Switch to the programming session",
    "desc": "The diagnostic client requests a transition from the Default Diagnostic Session (0x10 01) into the bootloader Programming Session (0x10 02) on the target physical ECU address.",
    "trace": "TX (0x0692): 02 10 02 00 00 00 00 00\nRX (0x0612): 06 50 02 00 32 01 F4 00",
    "sec": "Halts normal application cyclic CAN frames; transfers execution to AUTOSAR bootloader."
  },
  {
    "step": 2,
    "service": "UDS 0x27 01 / 02",
    "title": "Unlock flashing security access",
    "desc": "The client requests a cryptographic seed via 0x27 01 (or programming level sub-function) and returns the computed key via 0x27 02. In Bosch Grade-X, this token is generated dynamically by the ETAS cloud backend.",
    "trace": "TX (0x0692): 02 27 01 00 00 00 00 00\nRX (0x0612): 06 67 01 A4 9F 2C 81 00\nTX (0x0692): 06 27 02 5B 18 E0 44 00\nRX (0x0612): 02 67 02 00 00 00 00 00",
    "sec": "Invalid keys return NRC 0x35 (InvalidKey) and increment lockout timer counters."
  },
  {
    "step": 3,
    "service": "UDS 0x31 01 FF 00",
    "title": "Erase flash sectors (RoutineControl)",
    "desc": "Before new binary blocks can be written, the client invokes RoutineControl (0x31) sub-function 0x01 (StartRoutine) with routine identifier 0xFF00 (EraseMemory) for the target non-volatile flash sectors.",
    "trace": "TX (0x0692): 04 31 01 FF 00 00 00 00\nRX (0x0612): 03 7F 31 78 (ResponsePending)\nRX (0x0612): 05 71 01 FF 00 00 00 00",
    "sec": "ECU responds with NRC 0x78 (RequestCorrectlyReceived-ResponsePending) while erasing flash."
  },
  {
    "step": 4,
    "service": "UDS 0x34",
    "title": "Request download (address and compression)",
    "desc": "Client initiates download by specifying dataFormatIdentifier (compression & encryption flags), addressAndLengthFormatIdentifier, target starting memory address, and uncompressed payload size.",
    "trace": "TX (0x0692): 10 0B 34 00 44 80 04 00 (ISO-TP First Frame)\nRX (0x0612): 30 00 00 (Flow Control: Continue)\nTX (0x0692): 21 00 00 18 00 00 00 00\nRX (0x0612): 04 74 20 0F F0 00 00 00",
    "sec": "ECU returns maxNumberOfBlockLength (e.g., 0x0FF0 bytes per 0x36 TransferData block)."
  },
  {
    "step": 5,
    "service": "UDS 0x36",
    "title": "Stream the data blocks (TransferData)",
    "desc": "Client streams segmented binary blocks sequentially using UDS 0x36, incrementing the blockSequenceCounter (0x01 to 0xFF wrapping to 0x00) over ISO-TP multi-frame bursts.",
    "trace": "TX (0x0692): 1F F0 36 01 [Binary Payload...]\nRX (0x0612): 02 76 01 00 00 00 00 00\nTX (0x0692): 1F F0 36 02 [Binary Payload...]\nRX (0x0612): 02 76 02 00 00 00 00 00",
    "sec": "Requires large SRAM message buffers (STN / J2534 / STM32H7) to prevent ISO-TP buffer overflow."
  },
  {
    "step": 6,
    "service": "UDS 0x37",
    "title": "Close the transfer (RequestTransferExit)",
    "desc": "Once all binary blocks have been transmitted and acknowledged, the client issues RequestTransferExit (0x37) to close the active download stream.",
    "trace": "TX (0x0692): 01 37 00 00 00 00 00 00\nRX (0x0612): 01 77 00 00 00 00 00 00",
    "sec": "Closes transfer state machine and prepares bootloader for cryptographic signature check."
  },
  {
    "step": 7,
    "service": "HSM RSA-2048 / ECC P-256",
    "title": "Signature check in the hardware security module",
    "desc": "Typical automotive HSM class on Infineon TriCore AURIX: payload checksum plus asymmetric signature validation (often RSA-2048 or ECC P-256 class) against factory public certificates in bootloader ROM. Exact Grenadier curve/key sizes are not confirmed in open sources — treat as typical HSM class, not vehicle-specific primary.",
    "trace": "TX (0x0692): 04 31 01 02 02 [CRC/Sig]\nRX (0x0612): 05 71 01 02 02 00 (Signature Valid)",
    "sec": "Raw modified binaries cannot be flashed over CAN without factory private signing keys; tuning requires bench boot-pin access."
  },
  {
    "step": 8,
    "service": "UDS 0x11 01",
    "title": "Reset into the new application (ECUReset)",
    "desc": "Following successful HSM signature verification, the client sends ECUReset (0x11 01), rebooting the microcontroller out of the bootloader and into the newly flashed application software.",
    "trace": "TX (0x0692): 02 11 01 00 00 00 00 00\nRX (0x0612): 02 51 01 00 00 00 00 00",
    "sec": "Re-enables normal cyclic communication across all domain buses (FA-CAN, LP-CAN, CHCAN, BodyCAN, HMI-CAN)."
  }
] as const;
