import { DiagramFrame } from "@/components/portal/diagram-frame";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function AudioSection() {
  return (
    <section id="tab-audio" className="tab-panel doc">
      <header className="doc-head">
        <h1>Audio</h1>
        <p className="lede">Three upgrade levels, from a powered sub to a tuned DSP system with presets.</p>
        <div className="prose">
          <p>
            Base and premium trucks share the same door speakers and the same amplifier in the Neusoft head unit. Premium adds a{" "}
            <strong>JBL BassPro Nano</strong> under the passenger-side rear seat (right-hand side on a left-hand-drive truck). Every
            confirmed tap point is <strong>speaker-level</strong>.
          </p>
          <p className="muted small">Prices are estimates as of Oct 2026, not quotes. Confirm availability and price before you buy.</p>
          <p className="inline-links">
            <a href="#audio-l1">Level 1</a>
            <a href="#audio-l2">Level 2</a>
            <a href="#audio-l3">Level 3</a>
            <a href="#audio-taps">Tap points</a>
            <a href="#audio-tuning">Tuning</a>
            <a href="#audio-learning-resources">Videos</a>
          </p>
        </div>
      </header>

      <section className="doc-section">
        <h2>Choose a level</h2>
        <div className="audio-table-scroll">
          <table className="audio-table">
            <thead>
              <tr>
                <th>Level</th>
                <th>What you get</th>
                <th>How invasive</th>
                <th>Parts (USD)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><a href="#audio-l1">L1</a></td>
                <td>Powered sub and door treatment</td>
                <td>Low; medium if there’s no pre-wire</td>
                <td className="mono">$400–$1,200</td>
              </tr>
              <tr>
                <td><a href="#audio-l2">L2</a></td>
                <td>JL Audio VX700/5i, new fronts, and an amp-driven sub</td>
                <td>Medium (head-unit ISO plug and doors)</td>
                <td className="mono">$1,800–$4,000</td>
              </tr>
              <tr>
                <td><a href="#audio-l3">L3</a></td>
                <td>Separates on a VX800/8i with presets</td>
                <td>High (doors, A-pillars, tuning)</td>
                <td className="mono">$4,500–$9,000+</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="note warn">
          <p>
            <strong>Speaker-level only.</strong> Use the brown ISO 8-pin plug for L2 and L3, and the factory sub plug for L1. The gray ISO
            plug beside the radio is power and control: leave it alone. No OEM RCA, MOST, or optical music feed turned up in the installs
            checked.
          </p>
        </div>
        <p className="prose muted">Each level reuses the treatment and power work from the one before. If you skip to L3, take the door work with you.</p>
        <DiagramFrame kind="text" label="Upgrade path">
          <pre className="audio-arch" aria-label="Upgrade path">{"L1 powered sub + door treatment\n        │\n        ▼\nL2 brown ISO → VX700/5i → fronts + sub\n        │\n        ▼\nL3 separates on VX800/8i + DRC presets\n   2 Ω sub: VX1000/5i sub channel\n   CP208LG-W3v3 is one cargo option"}</pre>
        </DiagramFrame>
      </section>

      <section id="audio-baseline" className="doc-section">
        <h2>Factory system</h2>
        <div className="audio-table-scroll">
          <table className="audio-table">
            <thead>
              <tr>
                <th>Part</th>
                <th>Detail</th>
                <th>Confidence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Door speakers</strong></td>
                <td>
                  About 6″ coax front and about 4″ coax rear. The drivers are <strong>LaVoce</strong>, from Elettromedia’s plant. Support
                  mail has used the Hertz name, but they aren’t a Hertz catalog model. Premium does <strong>not</strong> change the doors.
                </td>
                <td>High</td>
              </tr>
              <tr>
                <td><strong>Amplifier</strong></td>
                <td>
                  The <strong>Neusoft</strong> head unit has an integrated amplifier, per support mail. Install threads place the unit under
                  the driver-side dash; no OEM layout drawing was checked. The doors run speaker-level from the radio. On premium, the extra
                  amp is inside the Nano and drives only the sub.
                </td>
                <td>Medium</td>
              </tr>
              <tr>
                <td><strong>Measured power</strong></td>
                <td>
                  One bench note puts the head unit near <strong>5.5–5.8 W per channel at 4 Ω</strong> (5.52 W front, 5.76 W rear). It
                  hasn’t been reconfirmed against a public lab report. The press “24 W” and a support note’s “45 W” are ratings, not
                  measurements.
                </td>
                <td>Unverified</td>
              </tr>
              <tr>
                <td><strong>Premium sub</strong></td>
                <td>
                  JBL BassPro Nano under the passenger-side rear seat on left-hand-drive trucks; the right-hand-drive side wasn’t rechecked.
                  Brochures only say “added subwoofer”; the JBL identity comes from a teardown.
                </td>
                <td>High</td>
              </tr>
              <tr>
                <td><strong>Signal types</strong></td>
                <td>
                  Speaker-level only in the installs checked; no OEM RCA, MOST, or optical feed. A 2026 sticker line “Aux Audio Input Jack”
                  is unverified as a preamp input.
                </td>
                <td>High (for the absence)</td>
              </tr>
              <tr>
                <td><strong>Front cutout</strong></td>
                <td>Installers report about 6″ (US), so a 6.5″ basket needs an adapter ring. No published mounting depth.</td>
                <td>Medium</td>
              </tr>
              <tr>
                <td><strong>Gateway and CAN</strong></td>
                <td>
                  No audio travels over CAN, so there’s nothing to design around there. A 2025 fuse chart labels rear-seat fuses
                  “Amplifier” (unverified); FI39 is still 10 A headlamp levelling on the 2024 and 2025 charts checked.
                </td>
                <td>High</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="audio-l1" className="doc-section">
        <h2>Level 1: powered sub and sound treatment</h2>
        <p className="prose muted">About $400–$1,200 in parts. Adds bass without touching the door speakers or the head-unit amp.</p>

        <h3>What to buy</h3>
        <div className="prose">
          <p>
            A compact powered sub on the factory speaker-level pre-wire, plus door treatment. On a premium truck the sub is already a{" "}
            <strong>JBL BassPro Nano</strong>: keep it, move it, or replace it on the same plug.
          </p>
        </div>

        <h3>Why it works</h3>
        <div className="prose">
          <p>
            If the unverified bench note holds, the head unit gives about 6 W per channel into small coax and stays fairly linear, so this
            level only needs to add bass. The pre-wire is already high-level, so a powered sub that accepts that feed needs no line-output
            converter. From the 5.5 W / 4 Ω note, the calculated speaker voltage is about 4.7 V RMS (a calculation, not a separate
            measurement), inside the Nano’s 0.25–10 V high-level input.
          </p>
          <p>
            Door treatment is the other half. One shop measured up to about 4 dB at some frequencies after three layers; it isn’t a flat
            boost across the band.
          </p>
        </div>

        <h3>Alternatives</h3>
        <div className="prose">
          <p>
            <a href="https://pioneercarentertainment.com/products/ts-wx130ea/" {...ext}>Pioneer TS-WX130EA</a>,{" "}
            <a href="https://www.focal.com/products/isub-active" {...ext}>Focal ISUB ACTIVE</a>, or{" "}
            <a href="https://www.garmin.com/en-US/p/1708881/pn/010-03254-00" {...ext}>JL Audio ACS110LG-TW1</a>. The ACS is the powered JL
            option; its own amp takes the high-level feed, and the driver stays with that amp. If you have the room, a Kicker PTRTP12-class
            cargo sub (current enclosure 51PTRTP12) works; give it a fused 4 AWG battery feed. The passive{" "}
            <a href="https://www.garmin.com/en-US/p/1668077/pn/010-03056-00" {...ext}>CP208LG-W3v3</a> needs an external amp, so it waits
            for L2.
          </p>
        </div>

        <h3>Signal flow</h3>
        <DiagramFrame kind="text" label="Level 1 signal flow">
          <pre className="audio-arch">{"[Neusoft HU] → door coax\n       │\n       └→ factory plug → powered sub\n          or a rear tap"}</pre>
        </DiagramFrame>

        <h3>Wiring</h3>
        <ol className="steps">
          <li>
            <strong>Preferred:</strong> lift the rear seat. The pre-wire is a grey-foam plug on the passenger side of the center tunnel,
            about a 10-pin Molex. Continuity-check L and R. The pitch wasn’t measured, and wire color doesn’t tell you the pin function.
          </li>
          <li>
            <strong>No pre-wire:</strong> run high-level into the sub, or use an LC2i Pro or PAC LP7-2 on the rear pairs. Keep the factory
            speakers in circuit.
          </li>
          <li>
            <strong>Relocating the Nano:</strong> Genesis Offroad’s kit is a bracket and a 42 in (1.07 m) lead. One published run to the
            driver seat used about 1.75 m, so measure your path.
          </li>
          <li>
            <strong>Replacing the Nano:</strong> unplug it and reuse L/R. The Nano’s own fuse is 15 A, and the factory circuit is sized
            for that draw, so a larger sub needs its own fused battery feed.
          </li>
          <li>Let the sub turn on from the speaker-level signal.</li>
        </ol>

        <h3>Pitfalls</h3>
        <ul className="list">
          <li>A large mono amp on the pre-wire power runs out of fuse and voltage.</li>
          <li>Set the Nano’s gain before deciding the factory sub is the limit.</li>
          <li>On hose-out floors, leave the drains open.</li>
          <li>L1 keeps the factory coax and adds no DSP, so a harsh front stage is still an L2 job.</li>
        </ul>

        <h3>Base vs premium</h3>
        <div className="audio-table-scroll">
          <table className="audio-table">
            <thead>
              <tr>
                <th />
                <th>Base</th>
                <th>Premium</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Sub path</strong></td>
                <td>Pre-wire (MY24+) or a rear speaker tap</td>
                <td>Keep, move, or replace the Nano on the same plug</td>
              </tr>
              <tr>
                <td><strong>Spend</strong></td>
                <td>Full L1</td>
                <td>Treatment, or a better under-seat unit if you keep the Nano</td>
              </tr>
              <tr>
                <td><strong>Packaging</strong></td>
                <td>Passenger-side rear is free for a sub or an aux battery</td>
                <td>The Nano and an aux battery want the same spot</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="muted small">Treatment $150–$400 · Sub and harness $250–$800 · Professional install typically adds $400–$900</p>
      </section>

      <section id="audio-l2" className="doc-section">
        <h2>Level 2: DSP amp, new speakers, and a sub</h2>
        <p className="prose muted">
          About $1,800–$4,000 in parts. Replaces the roughly 6 W head-unit channels with one DSP amp that also has a proper sub channel.
        </p>

        <h3>What to buy</h3>
        <div className="prose">
          <p>
            A <a href="https://www.garmin.com/en-US/p/1707941/pn/010-03332-00" {...ext}>JL Audio VX700/5i</a>, 6.5″ fronts on 6″
            adapters, and a sub on the amp’s sub channel (a shallow under-seat unit or a sealed box). Tap the brown ISO plug and treat the
            front doors. The passive dual-8{" "}
            <a href="https://www.garmin.com/en-US/p/1668077/pn/010-03056-00" {...ext}>CP208LG-W3v3</a> (010-03056-00) is one cargo
            option, not the default.
          </p>
        </div>

        <h3>Why it works</h3>
        <div className="prose">
          <p>
            The VX700/5i accepts the head unit’s speaker-level feed up to 16 V RMS, so there’s no line-output converter and no second
            processor. At 14.4 V and under 1% THD it delivers 75 W × 4 at 4 Ω, plus a sub channel rated 180 W at 4 Ω and 300 W at 2 Ω.
            That 300 W fits the CP208’s 200–500 W window if you choose that box. Set gain to the speaker: a C2-650x takes 60 W
            continuous, a C3-650 75 W, and a rear C2-400x 35 W.
          </p>
        </div>

        <h3>Alternatives</h3>
        <div className="prose">
          <p>
            <a href="https://www.audiotec-fischer.de/en/helix/amplifiers/amplify/2-series/206-dsp" {...ext}>HELIX AMPLIFY 206 DSP</a>{" "}
            (bridged pairs are rated at 4 Ω only),{" "}
            <a href="https://www.gladen.com/en-us/mosconi/mosconi-pico/mosconi-pico-v2-4-8-dsp-amplifier/" {...ext}>Mosconi PICO V2 4|8 DSP</a>,
            Audison AF M5.11 bit or AF C4.10 bit, or{" "}
            <a href="https://shop.car-u-audio.de/plug-and-play-Soundsystem-V3-fuer-Ineos-Grenadier-und-Quartermaster/KIT-SOUND-GRENADIER-V3" {...ext}>Car-U V3</a>.
          </p>
          <p>
            Car-U V3 is a 360 W four-channel DSP kit: 16.5 cm front woofers, adapters, a 20 cm sub under the passenger seat, harnesses,
            and an amp plate. The 25 mm A-pillar tweeters are extra, the base kit has no rear speakers, and the listing doesn’t name the
            amplifier. It was still €1,789 incl. VAT, now shown as a starting price, on 7 Dec 2026.
          </p>
          <p>
            Car-U also sells smaller{" "}
            <a href="https://shop.car-u-audio.de/fahrzeugspezifisch/ineos/grenadier-quartermaster.html" {...ext}>Grenadier and Quartermaster kits</a>: speakers only (V1 from
            €289, V2 with rear coaxials from €409), an amp-only 4 × 90 W DSP upgrade (from €999), and an under-seat sub enclosure (€759, needs an external amp). Prices
            include VAT (Dec 2026).
          </p>
        </div>

        <h3>Signal flow</h3>
        <DiagramFrame kind="text" label="Level 2 signal flow">
          <pre className="audio-arch">{"brown ISO → VX700/5i\n  fronts   HPF ~80 Hz\n  rears    HPF ~100 Hz\n  sub ch   LPF ~80 Hz"}</pre>
        </DiagramFrame>

        <h3 id="audio-jl-l2">An all-JL Audio build</h3>
        <p className="prose muted">The same L2 setup using current JL parts. The dual-8 is one sub option.</p>
        <div className="audio-table-scroll">
          <table className="audio-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Part</th>
                <th>On this truck</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Input</strong></td>
                <td>
                  Brown ISO into the <a href="https://www.garmin.com/en-US/p/1707941/pn/010-03332-00" {...ext}>VX700/5i</a>. Add a{" "}
                  <a href="https://www.garmin.com/en-US/p/1669877/pn/010-03167-00" {...ext}>FiX-86</a> only if you want its signal
                  cleanup first.
                </td>
                <td>
                  Differential inputs, 200 mV–16 V RMS, no line-output converter (
                  <a href="https://static.garmin.com/pumac/VX700_5i_MAN.pdf" {...ext}>connection guide</a>). DC Offset turn-on watches
                  analog input 1 and expects midrange there, so put a full-range front channel on input 1 if you use that mode. Signal
                  Sensing turns on from any full-range signal. The FiX-86 (8 in, up to 30 V, front/rear/sub RCA) is optional.
                </td>
              </tr>
              <tr>
                <td><strong>Amp and DSP</strong></td>
                <td>VX700/5i, TüN, DRC-205</td>
                <td>
                  75 W × 4 at 4 Ω; sub 180 W at 4 Ω or 300 W at 2 Ω (14.4 V, under 1% THD). TüN configures the amp. The DRC-205, sold
                  separately, recalls up to six presets.
                </td>
              </tr>
              <tr>
                <td><strong>Speakers</strong></td>
                <td>
                  <a href="https://support.garmin.com/en-US/?partNumber=010-03174-00" {...ext}>C2-650x</a> or{" "}
                  <a href="https://www.garmin.com/en-US/p/1705446/pn/010-03172-00" {...ext}>C3-650</a> fronts; C2-400x rears only as
                  fill.
                </td>
                <td>6″ adapters for the 6.5″ frames. C2-650x 60 W, C3-650 75 W, C2-400x 35 W, all 4 Ω. Set gain to the speaker.</td>
              </tr>
              <tr>
                <td><strong>Sub (one option)</strong></td>
                <td>
                  <a href="https://www.garmin.com/en-US/p/1668077/pn/010-03056-00" {...ext}>CP208LG-W3v3</a>
                </td>
                <td>
                  Passive slot-ported MicroSub: two 8W3v3-4 drivers on one terminal, 2 Ω, 500 W RMS, recommended amp 200–500 W. 35.5 × 11.0
                  × 5.125 in, 32.2 lb (<a href="https://support.garmin.com/en-US/?partNumber=010-03056-00" {...ext}>010-03056-00</a>).
                  Measure the cargo floor first. The 300 W sub channel suits it; the full-range pairs bridge to 200 W at 4 Ω, so keep them
                  off this 2 Ω box. The powered ACP208LG-W3v3 is a different cabinet with its own amp; don’t connect a VXi to it.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Wiring</h3>
        <ol className="steps">
          <li>The brown ISO plug carries the speakers. Leave the gray plug beside it alone.</li>
          <li>
            Use an ISO T-harness: female end into the head unit, male end back to the factory loom after the new amp’s outputs. Never
            connect the factory amp and the new amp to the same voice coil.
          </li>
          <li>
            Audison leads: the older{" "}
            <a href="https://12volt-shop.com/storage/documents/1136/audison_pp-cable_product-info-rev-18a.pdf" {...ext}>Prima AP 260 P&amp;P I/O</a>{" "}
            is an extension for AP bit amps, not an amplifier, and isn’t shown to fit Forza AF, JL, or this brown plug. The current lead
            is the CN ISO 260P&amp;P I/O plus a CN ISO T-harness; Grenadier fit is unverified.
          </li>
          <li>
            A common amp location is under a front seat. The Car-U V3 and V4M kits include a plate but don’t say which seat, so check the
            kit you buy.
          </li>
          <li>Run the sub from the amp’s sub output. On premium, move or remove the Nano the same day.</li>
          <li>
            Turn the amp on with its signal sensing, or a verified accessory tap. One install used under-seat FI39, which is the 10 A
            headlamp-levelling circuit on the charts checked. Verify for your VIN.
          </li>
        </ol>

        <h3>Pitfalls</h3>
        <ul className="list">
          <li>A 6.5″ basket without the 6″ adapter ring won’t seal.</li>
          <li>Factory speakers left in parallel with the amp outputs.</li>
          <li>New fronts with no high-pass filter, still sharing bass with the Nano.</li>
          <li>A seat-bolt ground, or power wire too light for the amp’s draw.</li>
          <li>A bridged VXi pair into the CP208. Those bridge ratings are at 4 Ω.</li>
          <li>Connecting a VXi to the powered ACP208LG-W3v3.</li>
        </ul>
        <p className="muted small">
          DSP and ISO harness $700–$1,800 · Speakers $300–$900 · Sub $250–$800 · Treatment and wire $200–$500 · Professional install
          $800–$2,000 · Car-U V3 €1,789 incl. VAT
        </p>
      </section>

      <section id="audio-l3" className="doc-section">
        <h2>Level 3: separates, high-end DSP, and presets</h2>
        <p className="prose muted">
          About $4,500–$9,000+ in parts. An active front stage, rear fill, and presets you can switch from the seat.
        </p>

        <h3>What to buy</h3>
        <div className="prose">
          <p>
            A <a href="https://www.garmin.com/en-US/p/1865621/pn/010-03111-00" {...ext}>JL Audio VX800/8i</a>, separates, and a DRC-205.
            Tweeters go in the A-pillars, midbass in the doors, and rears as fill. If the sub is the 2 Ω CP208LG-W3v3, run it from the sub
            channel of a <a href="https://www.garmin.com/en-US/p/1707941/pn/010-03110-00" {...ext}>VX1000/5i</a> and keep the gain within
            200–500 W. Treat the doors before you chase EQ.
          </p>
        </div>

        <h3>Why it works</h3>
        <div className="prose">
          <p>
            Eight channels let tweeters, midbass, and rear fill each have their own filters and delays. The VX800/8i delivers 75 W × 8 at
            4 Ω, or 200 W per bridged pair at 4 Ω (14.4 V), which is the path for a 4 Ω sub. The CP208 is 2 Ω, so it needs a sub channel
            rated at 2 Ω; the VX1000/5i’s is 600 W at 2 Ω, above the enclosure’s 500 W continuous rating. The DRC-205, sold separately,
            recalls up to six presets, and TüN is the setup software. A FiX-86 in front of the VXi is optional.
          </p>
        </div>

        <h3>Alternatives</h3>
        <div className="prose">
          <p>
            <a href="https://www.audiotec-fischer.de/en/helix/amplifiers/next/v-eight-dsp-ultimate" {...ext}>HELIX NEXT V EIGHT DSP ULTIMATE</a>{" "}
            (its bridged ratings aren’t published, so put the sub on a rated channel), Audison AF C8.14 bit or AF M5.11 bit with DRC AC or
            DRC MP CAN, or{" "}
            <a href="https://shop.car-u-audio.de/plug-and-play-Soundsystem-V4M-fuer-Ineos-Grenadier-und-Quartermaster/KIT-SOUND-GRENADIER-V4M" {...ext}>Car-U V4M</a>.
          </p>
          <p>
            Car-U V4M is an 8-channel kit rated at 660 W by the shop: 16.5 cm fronts, adapters, 29 mm A-pillar tweeters, 100 mm rear coax,
            a 20 cm sub under the passenger seat, harnesses, a plate, a stand-alone kit, and a controller. The listing doesn’t name the
            amplifier. It was €2,549 incl. VAT on 21 Oct 2026. The 1000 W build in the{" "}
            <a href="https://www.youtube.com/watch?v=Q639RLfsdbg" {...ext}>Design Build Go video</a> isn’t a public Car-U product; ask the
            shop.
          </p>
        </div>

        <h3>Signal flow</h3>
        <DiagramFrame kind="text" label="Level 3 signal flow">
          <pre className="audio-arch">{"brown ISO speaker-level\n    → VX800/8i\n        tweets · midbass · rear fill · sub\n    DRC-205 presets\n\n2 Ω sub (CP208): VX1000/5i sub channel"}</pre>
        </DiagramFrame>

        <h3 id="audio-jl-l3">An all-JL Audio build</h3>
        <p className="prose muted">Two layouts using current JL parts. The dual-8 is one sub option in either.</p>
        <div className="audio-table-scroll">
          <table className="audio-table">
            <thead>
              <tr>
                <th>Layout</th>
                <th>Chain</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>A: amp with built-in DSP</strong></td>
                <td>
                  Brown ISO → optional FiX-86 →{" "}
                  <a href="https://www.garmin.com/en-US/p/1865621/pn/010-03111-00" {...ext}>VX800/8i</a> or{" "}
                  <a href="https://www.garmin.com/en-US/p/1707941/pn/010-03110-00" {...ext}>VX1000/5i</a>
                </td>
                <td>
                  VX800/8i: 75 W × 8 at 4 Ω, or 200 W × 4 bridged at 4 Ω (14.4 V,{" "}
                  <a href="https://static.garmin.com/pumac/VXi_800_8_MAN.pdf" {...ext}>connection guide</a>). A 4 Ω sub can use a bridged
                  pair. The CP208 is 2 Ω, so use the VX1000/5i sub channel (600 W at 2 Ω) with gain set within 200–500 W.{" "}
                  <a href="https://www.garmin.com/en-US/p/1668178/" {...ext}>C7</a> drivers are sold separately (ceramic-coated aluminum-dome
                  tweeter); C3 has a silk dome. Tweeters go in the A-pillars, and presets live on the DRC.
                </td>
              </tr>
              <tr>
                <td><strong>B: separate processor and amps</strong></td>
                <td>
                  Brown ISO → FiX-86 → <a href="https://www.garmin.com/en-US/p/1669058/pn/010-03166-00" {...ext}>TwK-88</a> → JD, RD, or
                  HD amps
                </td>
                <td>
                  The TwK-88 is 8 in / 8 out, line-level up to 7.1 V plus S/PDIF. It can’t take the Neusoft speaker outputs, so the FiX-86
                  is required (<a href="https://static.garmin.com/pumac/FiX_86_MAN.pdf" {...ext}>FiX-86 manual</a>,{" "}
                  <a href="https://static.garmin.com/pumac/TwK_MAN.pdf" {...ext}>TwK manual</a>). A DRC-200 comes with the TwK and holds up
                  to six presets. Downstream amps are JD, RD, HD, or a VXi used only for power. Run one tune. The TwK’s optical and coax
                  inputs are S/PDIF, not the Grenadier’s speaker wires.
                </td>
              </tr>
              <tr>
                <td><strong>Sub (one option)</strong></td>
                <td>
                  <a href="https://www.garmin.com/en-US/p/1668077/pn/010-03056-00" {...ext}>CP208LG-W3v3</a>
                </td>
                <td>
                  Passive dual 8″, part 010-03056-00. 2 Ω, 500 W RMS, 200–500 W recommended, 35.5 × 11.0 × 5.125 in, 32.2 lb. A
                  cargo-floor alternative to a sealed 10–12″ or a shallow under-seat sub; measure before you order. No Grenadier-specific
                  dual-8 turned up; this is JL’s current passive one.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Presets</h3>
        <div className="audio-table-scroll">
          <table className="audio-table">
            <thead>
              <tr>
                <th>Preset</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Street</strong></td>
                <td>Time-aligned to the driver, moderate sub</td>
              </tr>
              <tr>
                <td><strong>Trail</strong></td>
                <td>Less low end and more midbass against wind noise; ease off the 40–80 Hz cabin boom</td>
              </tr>
              <tr>
                <td><strong>Passenger</strong></td>
                <td>Balanced between both front seats</td>
              </tr>
              <tr>
                <td><strong>Quiet</strong></td>
                <td>Master down 6–12 dB, sub down</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="prose">
          <p>
            Save presets once the street tune is stable, and vary level and sub rather than the whole EQ. An optical input on a VXi or
            TwK-88, or an Audison B-CON (Audison retired its product page in 2026), can feed the DSP directly and leave the
            head unit for CarPlay and navigation. The HELIX NEXT V EIGHT DSP ULTIMATE already has USB PerfectStream, and a Helix Conductor
            or DIRECTOR is its preset remote.
          </p>
        </div>

        <h3>Pitfalls</h3>
        <ul className="list">
          <li>
            Bridging into 2 Ω. VXi and HELIX AMPLIFY 206 DSP bridge ratings are at 4 Ω; NEXT V EIGHT bridged ratings aren’t published.
          </li>
          <li>A VX1000/5i sub channel (600 W) into a CP208 without pulling the gain back within 200–500 W.</li>
          <li>A VXi connected to the powered ACP208.</li>
          <li>High-excursion midbass in untreated doors.</li>
          <li>Turning the head-unit volume back up after setting the DSP gains.</li>
          <li>Airbag and multi-function plugs in the doors while chasing speaker wires.</li>
          <li>Driving a C2-650x or C2-400x as if it could take the amp’s full 4 Ω channel rating.</li>
        </ul>
        <p className="muted small">
          DSP and controller $1,200–$3,500 · Separates $800–$2,500 · Sub and power $500–$1,500 · Treatment $400–$1,500 · Professional
          tune $300–$800 · Specialist builds often $8k–$15k installed · Car-U V4M €2,549 incl. VAT
        </p>
      </section>

      <section id="audio-taps" className="doc-section">
        <h2>Tap points</h2>
        <p className="prose muted">Every confirmed tap is speaker-level. Don’t plan around RCA, MOST, or CAN audio feeds.</p>
        <div className="audio-table-scroll">
          <table className="audio-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Location</th>
                <th>Pros</th>
                <th>Cons</th>
                <th>Use for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Head unit brown ISO 8-pin</strong></td>
                <td>Lower dash, driver side, under the steering column</td>
                <td>
                  Full 4-channel fade and balance. The older Audison Prima AP 260 P&amp;P I/O fits AP bit amps, not Forza AF or JL, and its
                  fit on this brown plug is unverified. Current Audison lead: CN ISO 260P&amp;P I/O plus a CN ISO T-harness.
                </td>
                <td>Hardest to reach, and the brown quad-lock can stick. The gray 8-pin next to it is <strong>not</strong> speakers.</td>
                <td>L2 and L3</td>
              </tr>
              <tr>
                <td><strong>Factory sub pre-wire</strong></td>
                <td>Under the rear seat, passenger side of the center tunnel. About a 10-pin Molex, often in grey foam; pitch not measured.</td>
                <td>Best L1 path: L/R plus Nano-class power. Widely reported on MY24+.</td>
                <td>MY23 presence unverified. Power is sized for a Nano-class sub, not a large mono amp.</td>
                <td>L1</td>
              </tr>
              <tr>
                <td><strong>Door speaker plugs</strong></td>
                <td>Inside each door card</td>
                <td>Ideal for swapping speakers; polarity is easy to check at the cone</td>
                <td>Poor for a full-system line-output tap; multi-pin plugs may share non-audio circuits</td>
                <td>All levels</td>
              </tr>
              <tr>
                <td><strong>B-pillar or sill loom</strong></td>
                <td>Behind the tread moulding or lower B-pillar trim</td>
                <td>Reachable without pulling the head unit, for a rear-only tap to a powered sub</td>
                <td>Fade is incomplete from rears only; wire colors aren’t ISO</td>
                <td>L1 fallback</td>
              </tr>
              <tr>
                <td><strong>Head unit gray ISO 8-pin</strong></td>
                <td>Next to the brown plug at the radio</td>
                <td>—</td>
                <td>Power and control. Don’t tap it for audio.</td>
                <td>None</td>
              </tr>
              <tr>
                <td><strong>OEM RCA, MOST, or optical</strong></td>
                <td>—</td>
                <td>—</td>
                <td>Not found. Don’t plan around it.</td>
                <td>None</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Which tap to use</h3>
        <DiagramFrame kind="text" label="Tap decision tree">
          <pre className="audio-arch">{"Full 4-ch DSP?\n  yes → brown ISO T (L2/L3)\n  no  → powered sub only?\n          yes → pre-wire (MY24+)?\n                  yes → factory L/R (L1)\n                  no  → rear speaker tap\n          speakers → door plugs"}</pre>
        </DiagramFrame>

        <h3>T-harness layout for L2 and L3</h3>
        <DiagramFrame kind="text" label="T-harness layout">
          <pre className="audio-arch">{"HU brown female → ISO male into HU\n                → DSP high-level in\nDSP speaker out → ISO female → doors"}</pre>
        </DiagramFrame>
        <p className="prose muted">
          Keep the factory brown plug intact on the vehicle side. Solder and heat-shrink, or a proper ISO plug-and-play kit, beats
          T-taps.
        </p>
      </section>

      <section id="audio-install-visuals" className="doc-section">
        <h2>Install photos and references</h2>
        <p className="prose muted">Forum threads, manuals, and shop write-ups, grouped by level. These are installer examples, not OEM documentation.</p>

        <h3>Level 1: sub pre-wire and Nano</h3>
        <ul className="list">
          <li>
            <a href="https://www.theineosforum.com/threads/kicker-12-sub-with-amp-install.12420507/" {...ext}>Kicker 12″ sub with amp install</a>.
            The grey-foam plug under the rear seat and its L/R taps.
          </li>
          <li>
            <a href="https://www.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwe2695a63/pdfs/JBL_Basspro%20Nano_Quick%20Start%20Guide_EN.pdf" {...ext}>JBL BassPro Nano quick start guide (PDF)</a>.
            Official wire colors, the 15 A fuse, and dimensions.
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=wwqeWjYvpdU" {...ext}>How to tune the Grenadier sound system</a>. Seat flipped, Nano
            under the right rear seat, gain, low-pass, and phase set in place.
          </li>
          <li>
            <a href="https://www.genesisoffroad.com/products/grenadier-speaker-relocation-bracket" {...ext}>Genesis Offroad Nano relocation kit</a>.
            Bracket plus a 42″ Micro-Fit extension.
          </li>
          <li>
            MY23 without a pre-wire:{" "}
            <a href="https://www.theineosforum.com/threads/subwoofer-adding-guideline-not-official.12412589/page-2" {...ext}>subwoofer guideline, page 2</a>{" "}
            (head-unit ISO splice). The factory sub-plug pin map is unpublished, so continuity-check on the truck.
          </li>
        </ul>

        <h3>Level 2: brown ISO plug, doors, and DSP</h3>
        <ul className="list">
          <li>
            <a href="https://www.theineosforum.com/threads/sound-system-upgrade-and-8-pin-connectors-disconnect.12420789/" {...ext}>Sound system upgrade: 8-pin disconnect</a>.
            The clearest photos of the brown and gray ISO plugs on the Neusoft unit, with unlocking tips.
          </li>
          <li>
            <a href="https://www.theineosforum.com/threads/grenadier-plug-and-play-soundsystem-how-we-do-it.12417518/" {...ext}>SiMsound: how we do it</a>.
            Door adapter rings for the 6″ cutout, and insulation before and after.
          </li>
          <li>
            <a href="https://www.innovative-ca.com/post/2024-ineos-grenadier" {...ext}>Innovative Car Audio: 2024 Grenadier</a>. Focal Flax
            Evo with the amp under the driver seat.
          </li>
          <li>
            <a href="https://12volt-shop.com/storage/documents/1136/audison_pp-cable_product-info-rev-18a.pdf" {...ext}>Audison Prima AP 260P&amp;P I/O (PDF)</a>.
            The older extension for AP bit amps; not evidence that it fits this brown plug, Forza AF, or JL.
          </li>
          <li>
            <a href="https://www.iso.schimkat.dk/" {...ext}>ISO 10487 pinout</a>. Generic brown block B speaker pins (FL/FR/RL/RR ±).
          </li>
          <li>
            <a href="https://commons.wikimedia.org/wiki/File:ISO_10487_connector_pinout.svg" {...ext}>ISO 10487 connector diagram (Wikimedia)</a>.
            Pin orientation.
          </li>
        </ul>

        <h3>Level 3: separates and high-end DSP</h3>
        <ul className="list">
          <li>
            <a href="https://www.theineosforum.com/threads/stereo-upgrade.12421895/" {...ext}>Stereo upgrade: under-seat DSP</a>. A MATCH UP
            8DSP in the old Nano bay (now sold as the UP 8DSP MK2). An example, not a recommendation.
          </li>
          <li>
            <a href="https://www.theineosforum.com/threads/grenadier-plug-and-play-soundsystem-how-we-do-it.12417518/page-2" {...ext}>SiMsound, page 2: DSP and DRC</a>.
            Frequency-response measurements, a roof-console controller, and an 8-channel amp.
          </li>
          <li>
            <a href="https://shop.car-u-audio.de/plug-and-play-Soundsystem-V4M-fuer-Ineos-Grenadier-und-Quartermaster/KIT-SOUND-GRENADIER-V4M" {...ext}>Car-U V4M kit</a>.
            8-channel DSP, mounting plate, and front adapters.
          </li>
        </ul>
      </section>

      <section id="audio-tuning" className="doc-section">
        <h2>Tuning</h2>
        <h3>Level 1 (sub only)</h3>
        <ul className="list">
          <li>Head-unit EQ <strong>flat</strong>, or a slight mid-bass cut. Don’t stack head-unit bass on top of sub gain.</li>
          <li>Sub low-pass: start at <strong>60–80 Hz</strong>, 12–24 dB/octave. Flip the phase if there’s a hole in the mid-bass.</li>
          <li>
            Stop raising gain before the door coax distorts. The doors are still on the head-unit channels (about 6 W, per the unverified
            bench note).
          </li>
          <li>
            Treat the <strong>doors first</strong>, then floor and cargo plastics. One shop measured up to about 4 dB at some frequencies,
            not a flat boost.
          </li>
        </ul>
        <h3>Levels 2 and 3</h3>
        <ol className="steps">
          <li>Head-unit tone controls <strong>flat</strong>, fader centered, loudness off.</li>
          <li>Set the DSP high-level input so the clip LEDs barely flicker at the highest usable head-unit volume.</li>
          <li>
            Crossovers: fronts high-pass at <strong>70–90 Hz</strong>, rears at <strong>90–120 Hz</strong>, sub low-pass at{" "}
            <strong>60–80 Hz</strong>.
          </li>
          <li>Time-align for the <strong>driver seat</strong> first.</li>
          <li>EQ by cutting, not boosting: 1–3 kHz harshness and 40–50 Hz cabin boom.</li>
          <li>
            L3 active 2-way: crossover around <strong>2.5–3.5 kHz</strong>, and phase-align the tweeter to the midbass.
          </li>
          <li>Levels: front midbass above rear fill; the sub should be felt, not located.</li>
          <li>Measure with a UMIK-1 and REW, or with TüN, bit Drive, or DSP PC-Tool.</li>
        </ol>
        <div className="note">
          <p>
            The head unit stays fairly linear and doesn’t roll off bass hard (medium confidence). If the 5.5 W / 4 Ω note holds, the
            calculated speaker voltage is about 4.7 V RMS; the 7 V figure is an input-class rating that covers this radio. Either way it’s
            only a few watts per channel, so L2 needs an external amp (high confidence that you need one; the watt figure itself is
            unverified).
          </p>
        </div>
      </section>

      <section id="audio-checklist" className="doc-section">
        <h2>Installer checklist</h2>
        <ol className="steps">
          <li>Confirm the pre-wire for the model year and region before calling L1 plug-and-play.</li>
          <li>Brown vs gray ISO: only brown carries speakers.</li>
          <li>Never put two amps on one voice coil.</li>
          <li>Fused battery feed at the battery, a short clean ground, and automatic turn-on or a verified remote wire.</li>
          <li>Most aftermarket fronts need 6″ adapters.</li>
          <li>A-pillar tweeters image better than door-only coax.</li>
          <li>Treatment is part of the job, especially in the doors.</li>
          <li>An aux battery and under-seat audio compete for the same space; pick one.</li>
          <li>On hose-out floors, don’t block the drains.</li>
          <li>Measure before you cut. ISO pin colors and the factory sub-plug pinout are still open questions.</li>
        </ol>
      </section>

      <section id="audio-learning-resources" className="doc-section">
        <h2>Videos</h2>
        <p className="prose muted">Grenadier-specific videos first; generic ones are labeled.</p>
        <ul className="link-list">
          <li>
            <a href="https://www.youtube.com/watch?v=2e9i_Xw2mX0" {...ext}>
              $99 powered sub vs the factory upgrade
              <span>L1 · Grendel Werks Garage (Dec 2026)</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=wwqeWjYvpdU" {...ext}>
              Tuning your Grenadier sound system
              <span>L1 · Ko Ineos Grenadier</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=BWoHvH-jIdA" {...ext}>
              Relocating the JBL Nano
              <span>L1 · Genesis Offroad</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=h1NtL7w1scc" {...ext}>
              Full sound system upgrade explained
              <span>L2–L3 · Studio Incar</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=-fazyPHkE6o" {...ext}>
              Focal speakers and AudioControl amp in a Trialmaster
              <span>L2 · World Wide Stereo (independent shop)</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=wo_akfV_11g" {...ext}>
              Dynaudio, Mosconi, and Illusion Audio build
              <span>L3 · Sound in Motion Boston (independent shop)</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=ef6YmJa_j2g" {...ext}>
              DSP tune and Dynamat sound deadening
              <span>L2–L3 · carstereochick</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=FSKNhOTTP-g" {...ext}>
              Custom A-pillars, 3D scan, and sub box
              <span>L3 · Cambridge Car Audio</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=Q639RLfsdbg" {...ext}>
              Plug-and-play kit, 660 W or 1000 W
              <span>L3 · Design Build Go</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=R7lgobJKwzk" {...ext}>
              Door card and speaker removal
              <span>L2 · Cambridge Car Audio</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=WD_NlOltt4A" {...ext}>
              Stock vs upgraded, listening demo
              <span>L2–L3 · Studio Incar</span>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/watch?v=t5p7EsFjIws" {...ext}>
              Tuning a Helix DSP with REW filter import
              <span>Generic · ResoNix</span>
            </a>
          </li>
        </ul>
        <p className="prose muted">
          No solid Grenadier head-unit-swap video exists. Keep the factory head unit and use the ISO T-harness and DSP path.
        </p>
      </section>

      <section id="audio-sources" className="doc-section">
        <h2>Sources</h2>
        <ul className="list">
          <li>INEOS MY24 press kit: four coaxials, Premium Sound, under-seat stowage vs the sub</li>
          <li>The Grenadier Forum: SiMsound plug-and-play teardown and measured head-unit watts, ISO and three-phase installs, the factory sub connector</li>
          <li>JBL BassPro Nano quick start guide: high-level wire colors</li>
          <li>Innovative Car Audio, Car Stereo Chick / Sounds Incredible, Car-U-Audio: install patterns (independent shops, no endorsement)</li>
          <li>Reddit r/ineosgrenadier: consensus that Advanced trim means the Nano only</li>
          <li>
            JL Audio (Garmin): <a href="https://static.garmin.com/pumac/VX700_5i_MAN.pdf" {...ext}>VX700/5i</a> and{" "}
            <a href="https://static.garmin.com/pumac/VXi_800_8_MAN.pdf" {...ext}>VX800/8i</a> connection guides,{" "}
            <a href="https://static.garmin.com/pumac/FiX_86_MAN.pdf" {...ext}>FiX-86</a> and{" "}
            <a href="https://static.garmin.com/pumac/TwK_MAN.pdf" {...ext}>TwK</a> manuals,{" "}
            <a href="https://www.garmin.com/en-US/p/1668077/pn/010-03056-00" {...ext}>CP208LG-W3v3</a> (010-03056-00), and{" "}
            <a href="https://www.garmin.com/en-US/p/1668178/" {...ext}>C7</a>. The JL power and enclosure figures on this page come from
            these.
          </li>
          <li>
            Audiotec Fischer:{" "}
            <a href="https://www.audiotec-fischer.de/en/helix/amplifiers/amplify/2-series/206-dsp" {...ext}>HELIX AMPLIFY 206 DSP</a> and{" "}
            <a href="https://www.audiotec-fischer.de/en/helix/amplifiers/next/v-eight-dsp-ultimate" {...ext}>HELIX NEXT V EIGHT DSP ULTIMATE</a>.
            Audison Forza pages for AF C4.10 bit, AF M5.11 bit, AF C8.14 bit, and DRC AC / DRC MP CAN. Car-U V3 and V4M listings checked
            21 Oct 2026.
          </li>
        </ul>
        <div className="note warn">
          <p>
            <strong>Still unknown:</strong> an authoritative ISO pin color map; the factory sub plug’s pitch and full pinout; which MY23 and
            MY24+ trucks have the pre-wire, by VIN or region; which side the Nano sits on in right-hand-drive trucks; and scope captures
            from more than one head unit. Verify on the truck before cutting.
          </p>
        </div>
      </section>
    </section>
  );
}
