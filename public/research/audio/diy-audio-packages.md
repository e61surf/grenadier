# DIY / pro installer audio packages — INEOS Grenadier

**Audience:** Tech-minded DIY owner or experienced system designer/installer.  
**Framing:** Independent Filbey / e61 Labs aftermarket reference — **not affiliated** with INEOS Automotive, Audison, Car-U, Design Build Go, or Garmin / JL Audio.  
**Sources:** [Factory audio OSINT](./grenadier-audio-osint.md) · [DIY plan](./diy-audio-plan.md)  
**Date:** 2026-10-19

One buy at each level. Example parts illustrate that buy. Confirm current availability and price before you order. Verify every connector on the vehicle before cutting.

The public Audio tab (`index.html?tab=audio`) and this note use the same path.

---

## Factory baseline (read this first)

| Fact | Detail | Implication |
| --- | --- | --- |
| Door stage | Same on **base** and **premium**: FL/FR ~6″ coax, RL/RR ~4″ coax. Drivers are **LaVoce**, from Elettromedia’s plant. Support mail has used the Hertz name; these are not a Hertz catalog model. | Premium does **not** change the doors |
| Amplification | **Neusoft** head unit. Support mail describes an integrated amplifier in that unit. Install threads place it under the driver dash; no OEM layout drawing was checked in this pass. On premium, the extra amp is inside the Nano and drives the sub. | Door drive is **speaker-level** from the radio |
| Measured power | One note in this guide puts the head unit near **5.5–5.8 W/ch @ 4 Ω** (**5.52 W** front, **5.76 W** rear). Not reconfirmed against a public lab report. Press “24 W” and a support note of “45 W” are rating lines, not that note. | Treat the watt figure as unverified. An external amp is still the practical L2 path |
| Premium / Advanced | **JBL BassPro Nano** under the passenger-side rear seat on left-hand-drive trucks. Right-hand-drive side was not rechecked. Brochures say an added subwoofer; the JBL identity is the teardown. | Base + aftermarket often beats OEM premium |
| Signal types | Speaker-level only in the installs checked. No OEM RCA, MOST, or optical music feed. A 2026 sticker line “Aux Audio Input Jack” is **unverified** as a preamp jack. | Design around high-level inputs / ISO T-harness |
| Front cutout | Installer reports put it near **6″ US**. A 6.5″ basket needs an adapter ring. No published mounting depth. | Order adapters with front speakers |
| ETGW / CAN | No audio-over-CAN path. A 2025 fuse-chart label of “Amplifier” on rear-seat fuses is **unverified**. **FI39** is still 10 A headlamp levelling on the 2024 and 2025 charts checked. | Do not plan a new cabin amp from those labels |

**Base vs premium:** same doors and head-unit amp. Premium already has the Nano on the pre-wire — keep it, move it, or replace it. Base MY24+ often has a grey-foam plug on the passenger side of the center tunnel. MY23 presence is **unverified**.

If that unverified 5.5 W / 4 Ω note holds, calculated speaker voltage is about **4.7 V RMS** (not a separate measurement). A “7 V” figure is an input-class rating, and it covers this radio. The head unit stays largely linear and does not roll bass off hard. The note is still only a few watts per channel.

---

## Signal tap-point matrix

All confirmed taps are **speaker-level**.

| Source | Location | Pros | Cons | Packages |
| --- | --- | --- | --- | --- |
| **HU brown ISO 8-pin** | Lower dash, driver side under the steering column | Full 4-ch fade and balance. The older **Audison Prima AP 260 P&P I/O** is an AP-bit extension, not a Forza AF or JL lead, and Grenadier brown-plug fit is unverified. Current Audison lead: **CN ISO 260P&P I/O** plus a CN ISO T-harness. | Hardest access. The brown plug can stick. The gray 8-pin beside it is power and control. | **L2 / L3** |
| **Factory sub pre-wire** | Under the rear seat, passenger side of the center tunnel. About **10-pin Molex**, often in grey foam. Pitch was not measured. | Best L1 path. L/R plus Nano-class power. MY24+ widely reported. | MY23 **unverified**. Power is sized for the Nano’s **15 A** fuse class, not a large mono. Wire color is not the pin function. | **L1** |
| **Door speaker plugs** | Inside each door card | Speaker swap. Polarity is easy at the cone. | A poor place for a full-system LOC. Multi-plugs can share non-audio circuits. | All levels, for the speakers |
| **B-pillar / sill loom** | After the tread moulding / lower B-pillar trim | Rear-only tap without head-unit surgery | Fade is incomplete if you only tap the rears. Colors are not ISO. | **L1 fallback** |
| **HU gray ISO 8-pin** | Next to the brown plug | — | Power and control. Leave it alone. | None |
| **OEM RCA / MOST / optical** | — | — | Not found in the installs checked | None |

### Tap decision

```
Full 4-ch DSP?
  yes → brown ISO T (L2/L3)
  no  → powered sub only?
          yes → pre-wire (MY24+)?
                  yes → factory L/R (L1)
                  no  → rear speaker tap
          speakers → door plugs
```

### T-harness (L2/L3)

```
HU brown female → ISO male into HU
                → DSP high-level in
DSP speaker out → ISO female → doors
```

Keep the factory brown plug intact on the vehicle side. Prefer solder and heat-shrink, or a proper ISO lead, over T-taps. Never parallel the factory amp and the new amp on one voice coil.

---

## Package overview

| Level | Buy | Invasive? | Parts band (USD, DIY labor excluded) |
| --- | --- | --- | --- |
| **L1** | Powered sub on the factory pre-wire, plus door treatment | Low → med if there is no pre-wire | **est. $400–$1,200** (Oct 2026, not a quote) |
| **L2** | **JL Audio VX700/5i**, fronts, sub on the amp’s sub channel | Med (brown ISO + doors) | **est. $1,800–$4,000** (Oct 2026, not a quote) |
| **L3** | Separates on a **JL Audio VX800/8i**, DRC presets. **VX1000/5i** when the sub is 2 Ω | High (doors, A-pillars, tune) | **est. $4,500–$9,000+** (Oct 2026, not a quote) |

```
L1 powered sub + door treatment
        │
        ▼
L2 brown ISO → VX700/5i → fronts + sub
        │
        ▼
L3 separates on VX800/8i + DRC presets
   2 Ω sub: VX1000/5i sub channel
   CP208LG-W3v3 is one cargo option
```

Kit and amplifier listings move. Confirm current availability and price when you order. Take the door treatment with you if you skip ahead to L3.

---

## L1 — Powered sub + sound treatment

### Buy

A compact powered sub on the factory speaker-level pre-wire, and door treatment. On a premium truck the sub is already a **JBL BassPro Nano** — keep it, relocate it, or replace it on the same plug.

### Why

If the unverified bench note holds, the head unit is about 6 W per channel into small coax, so this level only has to add bass. The pre-wire is already high-level. A powered enclosure that accepts that feed needs no line-output converter. The Nano’s high-level input is 0.25–10 V, which covers the ~4.7 V RMS figure calculated from that note (not a separate voltage measurement). Door treatment is the other half: one shop measured up to about 4 dB at some frequencies after three layers, which is not a flat boost across the band.

### Alternatives

[Pioneer TS-WX130EA](https://pioneercarentertainment.com/products/ts-wx130ea/), [Focal ISUB ACTIVE](https://www.focal.com/products/isub-active), or [JL Audio ACS110LG-TW1](https://www.garmin.com/en-US/p/1708881/pn/010-03254-00). The ACS is the powered JL example; its own amp takes high-level, and that driver stays with that amp. A Kicker PTRTP12-class cargo sub (current enclosure **51PTRTP12**) is the choice when you have the room — give it a fused 4 AWG battery feed. The passive [CP208LG-W3v3](https://www.garmin.com/en-US/p/1668077/pn/010-03056-00) needs an external amp, so it waits until L2.

An LC2i Pro or PAC LP7-2 is only for a sub that has no high-level input.

### Signal flow

```
[Neusoft HU] → door coax
       │
       └→ factory plug → powered sub
          or a rear tap
```

### Wiring

1. **Preferred:** rear seat up. Grey-foam plug on the passenger side of the tunnel, about 10-pin Molex. Continuity-check L and R. Pitch was not measured, and wire color is not the pin function. Nano harness colors, for the Nano’s own lead: White / White-black = left, Gray / Gray-black = right.
2. **No pre-wire:** high-level into the sub, or an LC2i Pro / PAC LP7-2 on the rear pairs. Keep the factory speakers in circuit.
3. **Relocate:** Genesis Offroad’s kit is a bracket and a 42 in (1.07 m) lead. One published run to the driver seat used about 1.75 m. Measure the path.
4. **Replace:** unplug the Nano and reuse L/R. The Nano’s own fuse is 15 A. A larger sub gets its own fused battery feed.
5. Let the sub turn on from the speaker-level signal.

### Tuning

- Head-unit EQ flat, or a slight mid-bass cut. Don’t stack head-unit bass and sub gain.
- Sub low-pass: start **60–80 Hz**, 12–24 dB/oct. Flip phase if the mid-bass cancels.
- Stop the gain before the door coax distorts. Those doors are still on ~6 W.
- Doors first, then floor and cargo plastics. Leave the hose-out drains open.

### Pitfalls

- A large mono on the pre-wire power runs out of fuse and voltage.
- Set the Nano gain before you decide the OEM sub is the limit.
- L1 leaves the OEM coax in place, with no DSP.

### Base vs premium

| | Base | Premium |
| --- | --- | --- |
| Sub path | Pre-wire (MY24+) or a rear tap | Keep, move, or replace the Nano on the same plug |
| Spend | Full L1 | Treatment, or a better under-seat unit, if you keep the Nano |
| Packaging | Passenger-side rear is free for a sub or an aux battery | Nano and an aux battery want the same spot |

### Rough cost

- Treatment: **$150–$400**
- Sub + harness: **$250–$800**
- **Total DIY parts estimate: ~$400–$1,200** (Oct 2026, not a quote) · Pro install add **$400–$900** typical

---

## L2 — DSP/amp + speakers + sub

### Buy

[JL Audio VX700/5i](https://www.garmin.com/en-US/p/1707941/pn/010-03332-00), 6.5″ fronts on 6″ adapters, and a sub on that amp’s sub channel — a shallow under-seat or a sealed box. Tap the brown ISO plug. Treat the front doors. The passive dual-8 [CP208LG-W3v3](https://www.garmin.com/en-US/p/1668077/pn/010-03056-00) (010-03056-00) is one cargo option, not the default.

### Why

The VX700/5i takes the head unit’s speaker-level feed up to **16 V RMS**, so this path has no LOC and no second processor. At 14.4 V and under 1% THD it is **75 W × 4 at 4 Ω**, with a sub channel at **180 W at 4 Ω** and **300 W at 2 Ω**. That 300 W sits inside the CP208’s **200–500 W** window if you choose that box. Set gain to the speaker: a **C2-650x** is 60 W continuous, a **C3-650** is 75 W, and a rear **C2-400x** is 35 W.

### Alternatives

[HELIX AMPLIFY 206 DSP](https://www.audiotec-fischer.de/en/helix/amplifiers/amplify/2-series/206-dsp) (bridge pairs at 4 Ω only), [Mosconi PICO V2 4|8 DSP](https://www.gladen.com/en-us/mosconi/mosconi-pico/mosconi-pico-v2-4-8-dsp), Audison **AF M5.11 bit** or **AF C4.10 bit**, or [Car-U V3](https://shop.car-u-audio.de/plug-and-play-Soundsystem-V3-fuer-Ineos-Grenadier-und-Quartermaster/KIT-SOUND-GRENADIER-V3). V3 is a 360 W four-channel DSP kit: front 16.5 cm woofers, adapters, a 20 cm sub under the passenger seat, harnesses, and an amp plate. The 25 mm A-pillar tweeters are a separate option, and the base box has no rear speakers. The listing does not name the amplifier. Shop price checked 21 Oct 2026 was **€1,789 incl. VAT**. Confirm current availability.

### Signal flow

```
brown ISO → VX700/5i
  fronts   HPF ~80 Hz
  rears    HPF ~100 Hz
  sub ch   LPF ~80 Hz
```

### Scenario — all JL Audio

The same L2 rack, inside the current JL catalog. The dual-8 is one sub in that rack.

| Role | Piece | On this vehicle |
| --- | --- | --- |
| Integration | Brown ISO into the VX700/5i. [FiX-86](https://www.garmin.com/en-US/p/1669877/pn/010-03167-00) only if you want its cleanup first. | Differential inputs, 200 mV–16 V RMS, no LOC ([connection guide](https://static.garmin.com/pumac/VX700_5i_MAN.pdf)). **DC Offset** turn-on watches analog input 1 and wants midrange there — land a full-range front channel on input 1 when you use that mode. **Signal Sensing** turns on from a full-range signal and does not use the input-1 rule. FiX-86 (8 in, up to 30 V, front/rear/sub RCA) is optional here. |
| Amp + DSP | VX700/5i, TüN, DRC-205 | 75 W × 4 @ 4 Ω, sub 180 W @ 4 Ω / 300 W @ 2 Ω (14.4 V, &lt;1% THD). TüN configures the amp. A **DRC-205**, sold separately, recalls up to six presets. |
| Speakers | [C2-650x](https://support.garmin.com/en-US/?partNumber=010-03174-00) or [C3-650](https://www.garmin.com/en-US/p/1705446/pn/010-03172-00) fronts. C2-400x rears only as fill. | 6″ adapters on the 6.5″ frames. C2-650x is 60 W, C3-650 is 75 W, C2-400x is 35 W, all 4 Ω. Set gain to the speaker. |
| Sub — one option | **CP208LG-W3v3** | Passive slot-ported MicroSub, two **8W3v3-4** on one terminal, **2 Ω**, **500 W RMS**, recommended amp **200–500 W**. **35.5 × 11.0 × 5.125 in**, **32.2 lb** ([010-03056-00](https://support.garmin.com/en-US/?partNumber=010-03056-00)). Cargo floor — measure the bay. The 300 W sub channel fits. Bridge ratings on the full-range pairs are 200 W at 4 Ω, so leave those pairs off this 2 Ω box. The powered **ACP208LG-W3v3** is a DCD amp and a different cabinet — keep a VXi off it. |

### Wiring

1. Brown ISO plug is speakers. The gray plug beside it stays put.
2. ISO T-harness: female into the head unit, male back to the factory loom after the new amp’s outputs. The older Audison Prima AP 260 P&P I/O is an AP-bit extension, not shown to fit Forza AF, JL, or this brown plug. The current Audison lead is the CN ISO 260P&P I/O plus a CN ISO T-harness; Grenadier fit is unverified.
3. A common mount is under a front seat. V3 and V4M contents lists include a plate and do not say which seat. Confirm it on the kit you buy.
4. Sub from the amp’s sub output. On premium, move or remove the Nano the same day.
5. Turn-on from the amp’s sensing, or a verified accessory tap. One install used under-seat **FI39**, the 10 A headlamp-levelling circuit on the charts checked. Verify per VIN.
6. Power: 4 AWG fused at the battery. Ground to scraped chassis near the amp.

### Tuning

1. All head-unit tone flat. Fader center. Loudness off.
2. Set high-level sensitivity so the clip lights barely tick at the loudest head-unit volume you will use.
3. Fronts HPF **70–90 Hz**. Rears HPF **90–120 Hz**. Sub LPF **60–80 Hz**.
4. Time-align to the driver seat.
5. Cut before you boost: 1–3 kHz harshness, 40–50 Hz cabin boom.
6. Front midbass over rear fill. Sub felt, not seen.

### Pitfalls

- A 6.5″ basket without the 6″ adapter rings loses its seal.
- OEM speakers left in parallel with the amp outputs.
- New fronts with no high-pass, still sharing bass with the Nano.
- A seat-bolt ground, or power lighter than the amp’s draw.
- A bridged VXi pair into the CP208. Those bridge ratings are at 4 Ω.
- Landing a VXi on the powered ACP208LG-W3v3.

### Rough cost

- DSP + ISO: **$700–$1,800**
- Speakers: **$300–$900**
- Sub: **$250–$800**
- Treatment and wire: **$200–$500**
- **Total DIY parts estimate: ~$1,800–$4,000** (Oct 2026, not a quote) · Pro install **$800–$2,000**
- Car-U V3 list **€1,789 incl. VAT** as of 21 Oct 2026 — confirm the current price. The parts bands are estimates, not quotes

---

## L3 — Separates + remote profiles

### Buy

[JL Audio VX800/8i](https://www.garmin.com/en-US/p/1865621/pn/010-03111-00), separates, and a **DRC-205**. Tweets go in the A-pillars, midbass in the doors, rears as fill. When the sub is the 2 Ω CP208LG-W3v3, use the sub channel on a [VX1000/5i](https://www.garmin.com/en-US/p/1707941/pn/010-03110-00) and set gain inside **200–500 W**. Treat the doors before you chase EQ.

### Why

Eight channels run tweets, midbass, and rear fill with their own filters and delays. The VX800/8i is **75 W × 8 at 4 Ω**, and a bridged pair is **200 W at 4 Ω** (14.4 V). That bridged pair is the 4 Ω sub path. The CP208 is 2 Ω, so it stays on a sub channel rated at 2 Ω. The VX1000/5i sub channel is **600 W at 2 Ω**, above the enclosure’s 500 W continuous rating. A DRC-205, sold separately, recalls up to six presets. TüN is the setup software. FiX-86 in front of the VXi is optional.

### Alternatives

[HELIX NEXT V EIGHT DSP ULTIMATE](https://www.audiotec-fischer.de/en/helix/amplifiers/next/v-eight-dsp-ultimate) (bridged rows are unrated, so plan the sub on a rated channel), Audison **AF C8.14 bit** or **AF M5.11 bit** with **DRC AC** or **DRC MP CAN**, or [Car-U V4M](https://shop.car-u-audio.de/plug-and-play-Soundsystem-V4M-fuer-Ineos-Grenadier-und-Quartermaster/KIT-SOUND-GRENADIER-V4M). V4M is an 8-channel kit at the shop’s **660 W** figure: 16.5 cm fronts, adapters, 29 mm A-pillar tweets, 100 mm rear coax, a 20 cm sub under the passenger seat, harnesses, a plate, a stand-alone kit, and a controller. Listed at **€2,549 incl. VAT** as of 21 Oct 2026. The listing does not name the amplifier. A 1000 W build in the [Design Build Go video](https://www.youtube.com/watch?v=Q639RLfsdbg) is not a public Car-U SKU — ask the shop. Confirm current availability.

### Signal flow

```
brown ISO speaker-level
    → VX800/8i
        tweets · midbass · rear fill · sub
    DRC-205 presets

2 Ω sub (CP208): VX1000/5i sub channel
```

### Scenario — all JL Audio

Two layouts, both current JL. The dual-8 is one sub in either layout.

| Path | Chain | Notes |
| --- | --- | --- |
| **A — amp with DSP** | Brown ISO → optional FiX-86 → [VX800/8i](https://www.garmin.com/en-US/p/1865621/pn/010-03111-00) or [VX1000/5i](https://www.garmin.com/en-US/p/1707941/pn/010-03110-00) | VX800/8i: 75 W × 8 @ 4 Ω, 200 W × 4 bridged @ 4 Ω (14.4 V, [connection guide](https://static.garmin.com/pumac/VXi_800_8_MAN.pdf)). A 4 Ω sub can take a bridged pair. CP208 is 2 Ω, so use the VX1000/5i sub channel and set gain inside 200–500 W. [C7](https://www.garmin.com/en-US/p/1668178/) drivers are sold separately (ceramic-coated aluminum-dome tweet) or use C3, whose dome is silk. Tweets in the A-pillars. Presets are on the DRC. |
| **B — processor and amps split** | Brown ISO → FiX-86 → [TwK-88](https://www.garmin.com/en-US/p/1669058/pn/010-03166-00) → JD, RD, or HD | TwK-88 is 8 in / 8 out, line-level up to **7.1 V** plus S/PDIF. It does not take the Neusoft speaker outs, so FiX-86 is required ([FiX-86 manual](https://static.garmin.com/pumac/FiX_86_MAN.pdf), [TwK manual](https://static.garmin.com/pumac/TwK_MAN.pdf)). **DRC-200** comes in the TwK box and holds up to six presets. Downstream amps are JD, RD, HD, or a VXi used only as power. Run one tune. Optical and coax on the TwK are S/PDIF, not the Grenadier speaker wires. |
| **Sub — one option** | **CP208LG-W3v3** | Passive dual 8″, part **010-03056-00**. 2 Ω, 500 W RMS, 200–500 W recommended, 35.5 × 11.0 × 5.125 in, 32.2 lb. Cargo-floor candidate beside a sealed 10–12″ or a shallow under-seat. Measure before you order. |

### Remote profiles

| Profile | Intent |
| --- | --- |
| Street | Driver time alignment, moderate sub |
| Trail | Less low end, more midbass for wind; ease 40–80 Hz cabin boom |
| Passenger | Balance toward both front seats |
| Quiet | −6 to −12 dB master, sub down |

Save the profiles after the street tune is stable, and change level and sub more than the whole EQ.

An optical input on a VXi or TwK-88, or an [Audison B-CON](https://audison.com/product/b-con/), can feed the DSP and leave the head unit for CarPlay and nav. HELIX NEXT V EIGHT DSP ULTIMATE already has USB PerfectStream. A Helix Conductor or DIRECTOR is the profile remote for that DSP.

Measure with a **Umik-1** and REW, or with TüN, bit Drive, or DSP PC-Tool.

Active two-way crossover is about **2.5–3.5 kHz**, then phase-align the tweet to the midbass.

### Wiring

1. Same brown ISO tap as L2.
2. Write the channel map before you crimp: tweet, midbass, rear, sub, and which pairs are allowed to bridge.
3. Fuse the battery feed close to the battery. Ground to scraped metal near the amp. Plan an aux battery if a winch and a large system share the charge.
4. Put the DRC where the driver can reach it.
5. On premium, the Nano comes out. Cap the unused pre-wire.

### Pitfalls

- Bridging into 2 Ω. VXi bridge ratings are at 4 Ω. HELIX AMPLIFY 206 DSP bridge ratings are at 4 Ω. NEXT V EIGHT bridged rows are unrated.
- A VX1000/5i sub channel at 600 W into a CP208 without the gain pulled back inside 200–500 W.
- A VXi on the powered ACP208.
- High-excursion midbass in untreated doors.
- Head-unit volume pushed back up after the DSP gains are set.
- Airbag and multi-function plugs in the doors while chasing speaker wires.
- A C2-650x or C2-400x fed as if it matched the amp’s full 4 Ω channel rating.

### Rough cost

- DSP + controller: **$1,200–$3,500**
- Separates: **$800–$2,500**
- Sub + power: **$500–$1,500**
- Treatment: **$400–$1,500**
- Pro tune: **$300–$800**
- **Total DIY parts estimate: ~$4,500–$9,000+** (Oct 2026, not a quote) · Specialist builds often **$8k–$15k** installed
- Car-U V4M list **€2,549 incl. VAT** as of 21 Oct 2026 — confirm the current price. The parts bands are estimates, not quotes
- 1000 W shop build: ask Design Build Go

---

## Installer checklist

1. Confirm the pre-wire (model year and region) before calling L1 plug-and-play.
2. Brown ISO for speakers. Gray ISO stays put.
3. No parallel amps on one voice coil.
4. Fused B+ at the battery, a short clean ground, and signal-sense or a verified remote.
5. 6″ adapters for 6.5″ fronts.
6. A-pillar tweets carry the stage once you are in separates.
7. Door treatment is part of the package.
8. An aux battery and under-rear audio want the same spot. Pick one.
9. Hose-out floors: leave the drains open.
10. ISO pin colors and the factory sub-plug pitch and pinout are still open. Continuity-check on the vehicle.

---

## Related

- [Factory OSINT](./grenadier-audio-osint.md)
- [DIY audio plan](./diy-audio-plan.md)
- Live site: https://grenadier-ten.vercel.app/?tab=audio

*Verify on the vehicle. Independent Filbey / e61 Labs reference — not an INEOS document.*
