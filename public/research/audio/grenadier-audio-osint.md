# Grenadier factory audio & aftermarket tap points (OSINT)

**Scope:** Public / grassroots sources only — forums, press kits, shop writeups, product pages, owner measurements.  
**Framing:** Independent Filbey / e61 Labs aftermarket reference. **Not affiliated** with INEOS Automotive. Nominative vehicle references only.  
**Date:** 2026-10-17  
**Companion:** [DIY audio plan](./diy-audio-plan.md) · [DIY / pro packages](./diy-audio-packages.md)

Confidence key: **high** = primary doc / multi-source agreement · **med** = credible secondary / single strong source · **low** = anecdotal, marketing, or contradicted · **unverified** = not confirmed in open sources this pass.

---

## Executive snapshot

| Topic | Best-supported finding | Conf. |
| --- | --- | --- |
| Base vs premium | Same 4 door speakers + Neusoft HU amp; premium adds **JBL BassPro Nano** under RH rear seat only | **high** |
| Separate OEM cabin amp | **None** for door speakers; “uprated amp” marketing = Nano’s built-in amp | **high** |
| Best signal tap | **Speaker-level** at HU **brown ISO 8-pin** (under driver dash) and/or factory **sub pre-wire** under rear seat | **high** |
| RCA / MOST / optical | **No** public evidence of OEM RCA outs or MOST/POF audio bus | **high** (absence) |
| ETGW / CAN for audio taps | Irrelevant for speaker-level DSP/amp installs | **high** |

---

## 1. Factory packages: base vs premium

### Naming (market-dependent)

| Market / source | Name | What it means |
| --- | --- | --- |
| INEOS press / EU configurator | **Premium Sound System** | Subwoofer option; Fieldmaster often includes it |
| US / Reddit | **Advanced speaker system** (~US$700 quoted by owners) | Same practical content: add-a-sub |
| Dealer inventory language | “4 Speakers” + “Regular Amplifier” | Base; “regular” = HU-integrated |

Sources: MY24 press kit ([Hedin PDF mirror](https://hedinautomotive.ch/wp-content/uploads/2024/08/INEOS_Press_Kit_MY24_EN.pdf)); [Reddit r/ineosgrenadier](https://www.reddit.com/r/ineosgrenadier/comments/1iupyou/advanced_speaker_system/); dealer listing language (e.g. Lyle Pearson inventory).

### Head unit / radio amp

| Item | Detail | Conf. | Sources |
| --- | --- | --- | --- |
| Supplier | **Neusoft** infotainment; model family cited as **INM2004MA / INM2004MC** (forum type-approval posts) | **high** / **med** | Supplier bulletin (Neusoft); [forum infotainment tag](https://www.theineosforum.com/tags/infotainment/) |
| Display | 12.3″ central touchscreen; CarPlay / Android Auto / BT / FM / DAB (region) | **high** | Press + INEOS support quotes on forum |
| Amp location | Support mail: integrated amplifier in the head unit. Install threads place that unit **under the steering wheel / driver-side lower dash** (not in doors). No OEM layout drawing was checked in the Oct 2026 pass | **med** | [SiMsound thread](https://www.theineosforum.com/threads/grenadier-plug-and-play-soundsystem-how-we-do-it.12417518/); [3-phase upgrade thread](https://www.theineosforum.com/threads/upgraded-the-stereo-in-3-phases-sharing-what-i-have-learned-and-completed.12420218/) |
| Electrical output (measured) | A note in this guide puts the head unit near **5.5–5.8 W/ch @ 4 Ω** (about **22–23 W** system total) and describes the response as largely **linear**. Not reconfirmed against a public lab report in the Oct 2026 pass | **unverified** | Earlier attribution: SiMsound bench; [adding subwoofer and amp](https://www.theineosforum.com/threads/adding-subwoofer-and-amp.12417381/) |
| Marketing wattage | Press kit: “four **24 W** coaxial speakers”; support emails: “**4 × 45 W** Hertz” | **Conflict** | Treat as **marketing / rating language**, not measured electrical power. The ~6 W/ch note in this guide is unverified. |

### Speakers (base = premium door stage)

| Position | Size / type | Brand / maker | Conf. |
| --- | --- | --- | --- |
| Front doors | ~**6″** 2-way coaxial (full-range) | Hertz / Elettromedia family; SiMsound: LaVoce (Elettromedia China plant) OEM parts | **high** for count/size; **med** for exact SKU |
| Rear doors | ~**4″** 2-way coaxial | Same family | **high** |
| Separate tweeters (OEM) | **None** | Low A-pillar / door-grille stage is a primary complaint | **high** |
| Center / dash / rear parcel | **None** reported | — | **high** (absence) |

INEOS Support (forum-quoted): *“2 × 45 watt full range 6″ … front door cards and 2 × 45 watt mid-range 4″ … rear door cards. All powered by an integrated amplifier built into the main head unit.”* — [Sound System & Premium Sound Details](https://www.theineosforum.com/threads/sound-system-premium-sound-details.12412159/).

Front mounting note (installer): stock cutout is closer to **6″ US** than Euronorm 6.5″; adapters often needed for aftermarket woofers ([SiMsound](https://www.theineosforum.com/threads/grenadier-plug-and-play-soundsystem-how-we-do-it.12417518/)). **Med.** No published mounting depth was found.

### Premium / Advanced: OEM sub only

| Item | Detail | Conf. |
| --- | --- | --- |
| Unit | **JBL BassPro Nano** — active under-seat; ~6×8″ driver; ~**100 W RMS** class amp in enclosure (shop measurement ~100 W; JBL marketing higher peak) | **high** (identity); **med** (exact RMS) |
| Location | Under **right rear** seat (passenger side LHD); replaces dry under-seat stowage on Fieldmaster when optioned | **high** |
| Door speakers / HU amp | **Unchanged** from base | **high** |
| Configurator wording | “Subwoofer and a more powerful amplifier” — widely called **misleading**; amp is **inside the Nano**, not a cabin amp upgrade | **high** (community + specialist consensus) |
| Controls | Gain / LP / phase / auto-on on unit; corded remote sometimes present / mis-shipped — see [PSA thread](https://www.theineosforum.com/threads/public-service-announcement-for-grenadiers-with-premium-sound-package.12413828/) | **med** |
| Tradeoff | Conflicts with **aux battery** under rear seat packaging | **high** (press kit + owners) |

**Community verdict (consistent across Reddit + forum):** Premium is “same speakers + cheap add-a-sub”; many prefer base + aftermarket, or relocate/replace Nano. **Med–high** as opinion consensus, not OEM claim.

---

## 2. Known signal sources

### Confirmed / strongly evidenced

| Source | Type | Notes | Conf. |
| --- | --- | --- | --- |
| HU **brown ISO 8-pin** speaker connector | **Speaker-level** FL/FR/RL/RR | Primary tap for DSP/amp T-harness; female into HU → amp high-level in; amp out → factory harness side | **high** |
| HU **gray** 8-pin (adjacent) | Power / control (not speaker outs) | Owners remove both when accessing unit; **do not confuse** with brown speaker plug | **med** |
| Door speaker wires | Speaker-level | Accessible at doors for speaker swap; also present in brown ISO | **high** |
| Factory **sub pre-wire** (MY24+ widely reported) | Power + **speaker-level** L/R for Nano | Foam-wrapped at **RH of center tunnel under rear seat**; 10-pin **Molex Micro-Fit 3.0** dual-row; fuse often cited **15 A** | **high** location; **med** fuse/MY23 caveats |
| Aux jack on dealer radio feature lists | Possible 3.5 mm / aux input | Listed on some inventory pages; **not** documented as a clean preamp/RCA feed for aftermarket amps | **low** / **unverified** for install use |

### Not found in open sources (treat as absent until proven)

| Interface | Status |
| --- | --- |
| OEM **RCA** preamp outs | **Unverified / none reported** |
| **MOST** / plastic optical fiber audio | **No Grenadier evidence**; architecture appears copper speaker-level from HU |
| Dedicated digital amp bus (A2B / AVB audio) | **Unverified / none reported** |
| Audio over **CAN/LIN** as primary speaker feed | **Unverified**; music transport may use vehicle networks for **control**, but door drive is analog speaker-level from HU |
| Published OEM **amp harness pinout** PDF | **Not public**; grassroots ISO + JBL Nano harness comparison only |

### Useful electrical character (for LOC / DSP gain)

- Owner/specialist measurements: HU outputs **do not heavily clip** at max volume; high-level inputs rated to ~**7 V** class are typically sufficient (**med**).
- Signal described as **linear** with usable bass content — reduces need for “bass restore” LOC features vs some OEM DSP systems (**med**).
- Absolute power is low → efficient speakers or external amp still required for meaningful SPL (**high**).

### Sub harness pinout

**Unverified as a complete public pin map.** Working method from owners:

1. Match pin geometry to **JBL BassPro Nano** harness (square vs rounded cavities).
2. Use JBL high-level color guide for Nano itself: White/White-black = L+/L−; Gray/Gray-black = R+/R− ([JBL BassPro Nano QSG](https://www.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwe2695a63/pdfs/JBL_Basspro%20Nano_Quick%20Start%20Guide_EN.pdf)).
3. Factory plug also carries **B+ / ground** (and possibly sense); do **not** assume color = function without continuity check.

Extension / relocate installs use male–female Micro-Fit extensions to keep OEM plug intact ([relocate Nano thread](https://www.theineosforum.com/threads/relocate-factory-subwoofer-to-udner-drvier-seat.12417527/)).

---

## 3. Physical tap-point map (installer reports)

### A. Head unit / radio amp (primary full-system tap)

| Aspect | Report |
| --- | --- |
| Where | Lower dash, **driver side under steering column** |
| Access | Remove floor tray, sill, hood-release trim, lower dash panels; some slide unit forward after bracket/heatsink work |
| Connectors | **Brown** = speakers (ISO 8-pin / “quad lock”); **gray** = other; clips press toward harness |
| Difficulty | Repeatedly called the **hardest** mechanical step; specialty shops sometimes struggle with stuck brown plug |
| Pattern | Male/female ISO speaker extension → amp under seat → return amplified to factory speaker plug ([3-phase](https://www.theineosforum.com/threads/upgraded-the-stereo-in-3-phases-sharing-what-i-have-learned-and-completed.12420218/), [8-pin disconnect](https://www.theineosforum.com/threads/sound-system-upgrade-and-8-pin-connectors-disconnect.12420789/)) |
| Commercial | Older Audison Prima **AP 260 P&P I/O** is an AP-bit extension ([Audison PDF](https://12volt-shop.com/storage/documents/1136/audison_pp-cable_product-info-rev-18a.pdf), [CEN](https://www.cen.uk/products/audison-prima-ap-260p-p-i-o-iso-plug-play-extension-lead-in-out-cable-260cm)). Not shown to fit Forza AF, JL, or the Grenadier brown plug. Current Audison lead is [CN ISO 260P&P I/O](https://audison.com/product/cn-iso-260pp-i-o/) plus a CN ISO T-harness. Helix **PP ISO 5** is what some shops use; Car-U kits include their own harnesses |

**Best for:** L2/L3 DSP (full 4-ch + sub).

### B. Under seats (amp / shallow sub real estate)

| Spot | Use | Notes |
| --- | --- | --- |
| Under **front** seats | Shallow powered sub or DSP/amp | Innovative CA: Focal 8″ under **driver**; Car-U-Audio: sub under **passenger**; Nano relocates here when aux batt takes rear |
| Under **rear** seat (RH) | Factory Nano OR custom shallow box OR amp rack (if no aux batt) | Tight; parking-brake / lines / plastic tray constraints |
| Under rear seat (center / tunnel) | Pre-wire discovery point | Foam + white tape common description |

### C. Factory sub pre-wire (best L1 / powered-sub tap)

| Aspect | Report |
| --- | --- |
| Where | Under rear seat, **passenger side of center tunnel** |
| Presence | Widely reported on **2024+**; multiple posts claim **absent / different on MY23** — verify before promising PnP |
| Use | Plug JBL Nano, or high-level + power for aftermarket powered enclosure (e.g. Kicker PTRTP12-style builds adapting Bronco kits) |
| Caveat | Power budget sized for Nano-class (~15 A fuse lore) — **unverified** for large monoblocks; run dedicated B+/ground for serious amps |

### D. Rear quarters / cargo / spare

| Spot | Use | Notes |
| --- | --- | --- |
| Cargo floor behind rear seats | Sealed/downfire 10–12″ boxes; dual PowerSlim; amp racks under overland racks | Common “space for bass” choice; secure hard (L-track etc.) |
| Side rear quarters | Custom fiberglass / vinyl OEM+ boxes (e.g. Sounds Dynamic Cape Town report) | Clean look; fabrication |
| Spare tire / spare storage area | Possible enclosure volume on some builds | **Unverified** as a preferred stock tap region; cargo floor + behind seats more common than “spare well sub” lore |
| Folding seat strategy | Mount box on larger 60% side so 40% still folds | Shop practice (Sounds Incredible / Car Stereo Chick) |

### E. Doors & A-pillars (speakers, not signal)

| Spot | Use |
| --- | --- |
| Door cards | Coax → component woofer; treat outer skin + baffle + panel |
| A-pillars | Aftermarket tweeters (flush or pods); raises stage — highest-value non-DSP change for many owners |
| Tweeter aim | Shop debate: door flush (clean) vs A-pillar pods aimed at listeners (staging) |

---

## 4. Constraints (aftermarket design)

### ETGW / firewall / CAN

- Speaker-level and ISO T-harness installs **do not** require ETGW auth, UDS writes, or gateway bypass.
- Leave vehicle networks alone unless adding unrelated features (remote DSP control over BT/app is amp-local).
- **Airbag warning risk:** one owner disconnected a door plug that shared **airbag** circuits while chasing speaker wires — verify connector function before unplugging multi-use plugs (**med**, single report, high severity).

### Battery / ground / remote turn-on

| Topic | Guidance from installs | Conf. |
| --- | --- | --- |
| Amp power | Fused B+ near battery; adequate gauge; water-aware routing | **high** (universal) |
| Ground | Short chassis ground at amp; scrape paint; avoid seat bolts as sole ground | **high** |
| Aux battery | Common under rear seat — competes with Nano / amp rack space | **high** |
| Remote turn-on | Piggyback fuse examples: under-seat fuse panel **FI39** headlight-leveling circuit (owner report); or signal-sense / LOC sense | **med** (vehicle-specific verify) |
| Dual battery / charging | Large monoblocks + winch/aux loads → plan electrical capacity; not audio-bus-limited | **med** |

### Smart alternator / noise

- Grenadier uses modern charging; **RPM-varying whine** is a general risk with poor grounds or shared grounds — not Grenadier-unique.
- Owner anecdotal: PS pump whine more audible at low volume until sub fills mid-bass ([under-seat Focal build](https://www.theineosforum.com/threads/installing-aftermarket-subwoofer-under-rear-right-passenger-seat.12417528/)).
- Mitigations: solid grounds, isolated amp chassis, separate power/signal routing, DSP filtering — standard practice. **Grenadier-specific alternator-noise case studies: sparse (low).**

### Cabin acoustics / rattles / treatment

Priority areas reported by shops & owners:

1. **Doors** (outer skin CLD + foam + panel) — up to ~**4 dB** cited by SiMsound between untreated/treated doors (**med**).
2. **Floor / wheel arches / cargo floor**
3. **B-pillars, rear cargo plastics, rear door/rack panels**
4. **Headliner / roof** (full-strip jobs)
5. Loose plastics / gear rails when cargo subs hit hard

Hose-out / drain floor design: avoid glue-heavy treatments that defeat drainage if owner relies on wash-down floors (**design constraint**, owner preference).

---

## 5. Community installs & specialist shops

### Forums / Reddit

| Thread / venue | Why it matters |
| --- | --- |
| [SiMsound PnP how we do it](https://www.theineosforum.com/threads/grenadier-plug-and-play-soundsystem-how-we-do-it.12417518/) | Best public teardown of base vs premium + measured HU watts |
| [Sound System & Premium details](https://www.theineosforum.com/threads/sound-system-premium-sound-details.12412159/) | INEOS Support speaker/HU quotes |
| [Factory sub connection location](https://www.theineosforum.com/threads/factory-subwoofer-connection-location.12415594/) | Pre-wire discovery photos |
| [Kicker 12″ sub install](https://www.theineosforum.com/threads/kicker-12-sub-with-amp-install.12420507/) | Cargo powered sub via factory pre-wire |
| [3-phase stereo upgrade](https://www.theineosforum.com/threads/upgraded-the-stereo-in-3-phases-sharing-what-i-have-learned-and-completed.12420218/) | ISO harness procedure + FI39 remote tip |
| [8-pin connectors disconnect](https://www.theineosforum.com/threads/sound-system-upgrade-and-8-pin-connectors-disconnect.12420789/) | HU plug release tips |
| [Amazing Audison kit](https://www.theineosforum.com/threads/amazing-aftermarket-audio-system-speaker-upgrade.12416896/) | Owner review of German PnP kit |
| [After Market Audio Upgrade](https://www.theineosforum.com/threads/after-market-audio-upgrade.12413409/) | Early planning + treatment ambitions |
| [r/ineosgrenadier Advanced speaker](https://www.reddit.com/r/ineosgrenadier/comments/1iupyou/advanced_speaker_system/) | US “advanced = Nano only” consensus |

### Shops / kits (independent; no endorsement)

| Shop / kit | Region | Pattern |
| --- | --- | --- |
| **Car-U-Audio / SiMsound** (shop.car-u-audio.de) | DE / ship WW | Audison V1–V4M PnP; ISO at HU; A-pillar tweets; under-seat sub; door damping packs. **V4M** = `KIT-SOUND-GRENADIER-V4M` (8-ch / **660 W** system) |
| **Design Build Go** (Statesville, NC) | US | Installs/stocks **“Bjorn’s Audison”** Grenadier PnP — **660 W** (video) and shop-stock **1000 W** Bjorn-built variant; Dynamat recommended. Overview: [Q639RLfsdbg](https://www.youtube.com/watch?v=Q639RLfsdbg) |
| **Innovative Car Audio** | CA, US | Focal Access + Mosconi PICO 4\|8; under-driver shallow sub; door treatment |
| **Sounds Incredible Mobile** (via Car Stereo Chick) | CT, US | Full Dynamat cabin; Helix V Eight DSP Ultimate + P One; Morel; cargo amp rack |
| **Cambridge Car Audio** | UK | Grenadier packages / custom sub & speaker videos |
| **Sounds Dynamic** (owner report) | Cape Town | Rockford + fiberglass cargo side box; amp under rear seat |

### YouTube (examples)

| Video | Topic |
| --- | --- |
| [Grenadier DSP Audio Rescue + Dynamat](https://www.youtube.com/watch?v=ef6YmJa_j2g) | Retune + more deadening after harsh install |
| [DBG Audison kit overview](https://www.youtube.com/watch?v=Q639RLfsdbg) | Bjorn Audison PnP unboxing/packaging — 660W shown / 1000W shop stock |
| [Cambridge Car Audio Short](https://www.youtube.com/shorts/5J-4Z2sP10o) | Shop install teaser |
| Car-U-Audio German explainer (linked from forum: `youtu.be/hLGfTj5Ja-E`) | OEM system critique + PnP overview |

---

## 6. Implications for L1 / L2 / L3 packages

| Level | Intent (from DIY plan) | OSINT-backed path |
| --- | --- | --- |
| **L1** | Powered sub + treatment | Tap **factory sub pre-wire** (if present) or high-level from rears; cabin door/floor CLD; skip HU surgery if possible |
| **L2** | Front DSP/amp + better speakers/coax + sub | **Brown ISO** T-harness → 4–5 ch DSP; A-pillar tweets; door adapters for 6″ → 6.5″; under-seat or cargo sub; lighter **Car-U V3** PnP alt |
| **L3** | Separates + high-end DSP (5–8 ch) | Same ISO tap; full door rebuild; **DBG / Bjorn Audison** 660W (V4M match) or 1000W shop stock PnP; optional USB/BT into DSP; cargo rack amp platform |

---

## 7. Open gaps / needs measurement

| Gap | Why it matters |
| --- | --- |
| Authoritative **ISO pin color map** for Grenadier brown plug | Safer DIY T-harness docs |
| Complete **Micro-Fit 10-pin** factory pinout (power / sense / L/R) | Safe non-Nano amp use of pre-wire |
| Confirm **MY23 vs MY24+** pre-wire presence by VIN/region | Package sales accuracy |
| Scope captures of HU output vs volume (multiple units) | Gain setting guidance |
| Whether any market has true multi-amp OEM audio | Currently evidence says no |
| Spare-well enclosure dimensions | Only if L1 cargo-spare path is pursued |

---

## Source index (selected)

1. INEOS MY24 Press Kit — four 24 W coaxials; Premium Sound; under-seat stowage vs sub — [PDF](https://hedinautomotive.ch/wp-content/uploads/2024/08/INEOS_Press_Kit_MY24_EN.pdf)  
2. Grenadier Supplier Bulletin 2021 — Neusoft infotainment partner — [PDF](https://www.defender2.net/gallery/albums/userpics/24776/Grenadier-Supplier-Bulletin-Partner-Edition-2021.pdf)  
3. The Grenadier Forum — SiMsound PnP / premium teardown — [12417518](https://www.theineosforum.com/threads/grenadier-plug-and-play-soundsystem-how-we-do-it.12417518/)  
4. The Grenadier Forum — INEOS Support speaker specs — [12412159](https://www.theineosforum.com/threads/sound-system-premium-sound-details.12412159/)  
5. The Grenadier Forum — ISO / 3-phase install — [12420218](https://www.theineosforum.com/threads/upgraded-the-stereo-in-3-phases-sharing-what-i-have-learned-and-completed.12420218/)  
6. The Grenadier Forum — factory sub connector — [12415594](https://www.theineosforum.com/threads/factory-subwoofer-connection-location.12415594/)  
7. JBL BassPro Nano Quick Start Guide — high-level wire colors  
8. Innovative Car Audio — 2024 Grenadier upgrade — [post](https://www.innovative-ca.com/post/2024-ineos-grenadier)  
9. Car Stereo Chick / Sounds Incredible — dampening + Helix/Morel — [article](https://carstereochick.com/2026/02/27/ineos-grenadier-sound-dampening-audio-upgrade/)  
10. Car-U-Audio shop — V3/V4M kit contents — [shop](https://shop.car-u-audio.de/fahrzeugspezifisch/ineos/grenadier-quartermaster.html)  
11. Reddit — Advanced = Nano only — [thread](https://www.reddit.com/r/ineosgrenadier/comments/1iupyou/advanced_speaker_system/)

---

*Independent aftermarket OSINT for Filbey / e61 Labs. Not an INEOS document. Verify on vehicle before cutting or selling harness kits.*
