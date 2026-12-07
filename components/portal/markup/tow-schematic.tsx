
import { ORGG_SCHEMATIC } from "@/lib/portal/orgg-diy";

const SANS = "var(--font-body), sans-serif";
const MONO = "var(--font-plex-mono), monospace";

function FourWireSchematic({ kind }: { kind: "diy" | "turnkey" }) {
  const box = kind === "diy" ? ORGG_SCHEMATIC.diy : ORGG_SCHEMATIC.turnkey;
  return (
    <svg viewBox="0 0 880 448" className="w-full h-auto" role="img" aria-label="4-wire Grenadier trailer kit. Hopkins GD, TM, LT, and RT are tied. AX, EB, and BU stay blank. The converter 12 volt feed is not the trailer AX pin.">
      <rect x="12" y="12" width="248" height="424" rx="8" fill="#181A19" stroke="#3A3E3B" strokeWidth="2" />
      <text x="136" y="36" textAnchor="middle" fill="#ECEDEB" fontFamily={SANS} fontSize="13" fontWeight="700">{ORGG_SCHEMATIC.vehicleTitle}</text>
      <text x="136" y="54" textAnchor="middle" fill="#C4A35A" fontFamily={MONO} fontSize="10">{ORGG_SCHEMATIC.vehicleSub}</text>
      <line x1="24" y1="66" x2="248" y2="66" stroke="#262927" />
      {ORGG_SCHEMATIC.inputs.map((row, index) => {
        const y = 96 + index * 36;
        return (
          <g key={row.label}>
            <rect x="24" y={y - 11} width="10" height="10" rx="2" fill={row.swatch} />
            <text x="40" y={y} fill="#BFDCCB" fontFamily={MONO} fontSize="11" fontWeight="700">{row.label}</text>
            <text x="108" y={y} fill="#ECEDEB" fontFamily={SANS} fontSize="11">{row.detail}</text>
            <line x1="260" y1={y - 4} x2="276" y2={y - 4} stroke={row.swatch} strokeWidth="2.5" />
          </g>
        );
      })}
      {ORGG_SCHEMATIC.vehicleFoot.map((line, index) => (
        <text key={line} x="24" y={340 + index * 18} fill={index === 0 ? "#C4A35A" : "#B0B4B1"} fontFamily={SANS} fontSize="11">{line}</text>
      ))}

      <rect x="276" y="12" width="280" height="176" rx="8" fill="#1F2220" stroke="#8DBBA2" strokeWidth="2" />
      <text x="416" y="36" textAnchor="middle" fill="#ECEDEB" fontFamily={SANS} fontSize="13" fontWeight="700">{box.title}</text>
      <text x="416" y="54" textAnchor="middle" fill="#B0B4B1" fontFamily={SANS} fontSize="11">{box.sub}</text>
      <line x1="292" y1="66" x2="540" y2="66" stroke="#262927" />
      {box.notes.map((note, index) => (
        <text key={note} x="292" y={92 + index * 22} fill="#ECEDEB" fontFamily={SANS} fontSize="12">{`• ${note}`}</text>
      ))}

      <rect x="276" y="200" width="280" height="236" rx="8" fill="#181A19" stroke="#C45C4A" strokeWidth="2" />
      <text x="416" y="228" textAnchor="middle" fill="#C45C4A" fontFamily={SANS} fontSize="14" fontWeight="700">{ORGG_SCHEMATIC.calloutTitle}</text>
      {ORGG_SCHEMATIC.calloutLines.map((line, index) => (
        <text key={line} x="416" y={258 + index * 28} textAnchor="middle" fill={index === 1 ? "#C45C4A" : "#ECEDEB"} fontFamily={index === 1 ? MONO : SANS} fontSize="13" fontWeight="700">{line}</text>
      ))}

      <rect x="572" y="12" width="296" height="424" rx="8" fill="#181A19" stroke="#C4A35A" strokeWidth="2" />
      <text x="720" y="36" textAnchor="middle" fill="#ECEDEB" fontFamily={SANS} fontSize="13" fontWeight="700">{ORGG_SCHEMATIC.socketTitle}</text>
      <text x="720" y="54" textAnchor="middle" fill="#B0B4B1" fontFamily={SANS} fontSize="11">{ORGG_SCHEMATIC.socketSub}</text>
      <line x1="588" y1="66" x2="852" y2="66" stroke="#262927" />
      {ORGG_SCHEMATIC.terminals.map((pin, index) => {
        const y = 100 + index * 42;
        const blank = pin.state === "blank";
        return (
          <g key={pin.id}>
            <text x="588" y={y} fill={blank ? "#C45C4A" : "#BFDCCB"} fontFamily={MONO} fontSize="13" fontWeight="700">{pin.id}</text>
            <text x="632" y={y} fill={blank ? "#B0B4B1" : "#ECEDEB"} fontFamily={SANS} fontSize="12">{pin.name}</text>
            <rect x="784" y={y - 14} width="64" height="20" rx="4" fill={blank ? "#2A1614" : "#142018"} stroke={blank ? "#C45C4A" : "#5B8F6B"} />
            <text x="816" y={y} textAnchor="middle" fill={blank ? "#C45C4A" : "#5B8F6B"} fontFamily={MONO} fontSize="10" fontWeight="700">{blank ? "BLANK" : "TIED"}</text>
          </g>
        );
      })}
      <text x="720" y="412" textAnchor="middle" fill="#B0B4B1" fontFamily={MONO} fontSize="10">{ORGG_SCHEMATIC.socketFoot}</text>
    </svg>
  );
}

export function TowSchematicSvg({
  title,
  subtitle,
  diodeOpacity,
  variant = "redarc",
  fourWireKind = "diy",
}: {
  title: string;
  subtitle: string;
  diodeOpacity: number;
  variant?: "redarc" | "four-wire";
  fourWireKind?: "diy" | "turnkey";
}) {
  if (variant === "four-wire") return <FourWireSchematic kind={fourWireKind} />;
  return (
    <>
{"            "}
    <svg viewBox="0 0 880 440" className="w-full h-auto" role="img" aria-label="Grenadier trailer harness and Redarc diode schematic">
      <rect x="16" y="18" width="236" height="210" rx="8" fill="#181A19" stroke="#3A3E3B" strokeWidth="2" />
      <text x="134" y="42" textAnchor="middle" fill="#ECEDEB" fontFamily="var(--font-body), sans-serif" fontSize="13" fontWeight="700">{"RR Quarter Panel Harness"}</text>
      <text x="134" y="60" textAnchor="middle" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="11">{"Upstream BCM 0x0681"}</text>
      <line x1="32" y1="70" x2="236" y2="70" stroke="#262927" />
      <text x="34" y="94" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"GRN/BRN"}</text>
      <text x="118" y="94" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"Right turn"}</text>
      <text x="34" y="118" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"YEL/GRY"}</text>
      <text x="118" y="118" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"Left turn"}</text>
      <text x="34" y="142" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"GRN/PUR"}</text>
      <text x="118" y="142" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"Tail / running"}</text>
      <text x="34" y="166" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="700">{"BLU/ORG"}</text>
      <text x="118" y="166" fill="#ECEDEB" fontFamily="var(--font-body), sans-serif" fontSize="12" fontWeight="600">{"Brake · Pin 9"}</text>
      <text x="34" y="192" fill="#C45C4A" fontFamily="var(--font-body), sans-serif" fontSize="11" fontWeight="600">{"Bundle has 3× BLU/ORG"}</text>
      <text x="34" y="210" fill="#8D928E" fontFamily="var(--font-body), sans-serif" fontSize="11">{"Verify 4th pin from left (+12V)"}</text>
      <line x1="252" y1="90" x2="318" y2="90" stroke="#5B8F6B" strokeWidth="2.5" />
      <line x1="252" y1="114" x2="318" y2="114" stroke="#A8945A" strokeWidth="2.5" />
      <line x1="252" y1="138" x2="318" y2="138" stroke="#7A6F8F" strokeWidth="2.5" />
      <line x1="252" y1="162" x2="318" y2="162" stroke="#8DBBA2" strokeWidth="3" />
      <rect x="318" y="28" width="248" height="188" rx="8" fill="#1F2220" stroke="#8DBBA2" strokeWidth="2" />
      <text x="442" y="52" textAnchor="middle" fill="#ECEDEB" fontFamily="var(--font-body), sans-serif" fontSize="13" fontWeight="700">{title}</text>
      <text x="442" y="70" textAnchor="middle" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="11">{subtitle}</text>
      <line x1="336" y1="80" x2="548" y2="80" stroke="#262927" />
      <text x="336" y="102" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"• Inductive sense; no lamp splice"}</text>
      <text x="336" y="122" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"• Listings: 4.2 A turn, 7.5 A tail"}</text>
      <text x="336" y="142" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"• Mount in RR quarter cavity"}</text>
      <text x="336" y="168" fill="#BFDCCB" fontFamily="var(--font-body), sans-serif" fontSize="12" fontWeight="600">{"Exit: round floor grommet only"}</text>
      <text x="336" y="190" fill="#C45C4A" fontFamily="var(--font-body), sans-serif" fontSize="11" fontWeight="600">{"Avoid blind oval grommet"}</text>
      <circle cx="285" cy="162" r="5" fill="#8DBBA2" />
      <line id="svgBrakeTapLine" x1="285" y1="162" x2="285" y2="292" stroke="#8DBBA2" strokeWidth="3" />
      <line x1="285" y1="292" x2="360" y2="292" stroke="#8DBBA2" strokeWidth="3" />
      <g style={{ opacity: diodeOpacity }}>
        <rect x="360" y="252" width="168" height="80" rx="8" fill="#181A19" stroke="#C4A35A" strokeWidth="2" />
        <text x="444" y="274" textAnchor="middle" fill="#ECEDEB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="700">{"EPDK-001 / 1N5408"}</text>
        <polygon points="412,286 412,310 438,298" fill="#C4A35A" />
        <line x1="440" y1="284" x2="440" y2="312" stroke="#ECEDEB" strokeWidth="3" />
        <text x="444" y="324" textAnchor="middle" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="11">{"Cathode stripe → Redarc"}</text>
      </g>
      <line x1="528" y1="292" x2="602" y2="292" stroke="#C45C4A" strokeWidth="3" />
      <text x="565" y="282" textAnchor="middle" fill="#C45C4A" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="600">{"16 AWG"}</text>
      <rect x="16" y="248" width="236" height="168" rx="8" fill="#181A19" stroke="#B08D57" strokeWidth="2" />
      <text x="134" y="274" textAnchor="middle" fill="#ECEDEB" fontFamily="var(--font-body), sans-serif" fontSize="13" fontWeight="700">{"Under Rear Passenger Seat"}</text>
      <text x="134" y="292" textAnchor="middle" fill="#8D928E" fontFamily="var(--font-body), sans-serif" fontSize="11">{"Redarc Tow-Pro Elite loom"}</text>
      <line x1="32" y1="302" x2="236" y2="302" stroke="#262927" />
      <text x="34" y="324" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="600">{"YEL/RED"}</text>
      <text x="108" y="324" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="11">{"+12V → Redarc BLK"}</text>
      <text x="34" y="344" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="600">{"BLK"}</text>
      <text x="108" y="344" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="11">{"GND → Redarc WHT"}</text>
      <text x="34" y="364" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="600">{"GRY 12G"}</text>
      <text x="108" y="364" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="11">{"Out → Redarc BLU"}</text>
      <text x="34" y="384" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="11" fontWeight="600">{"VIO/ORG"}</text>
      <text x="108" y="384" fill="#C4A35A" fontFamily="var(--font-body), sans-serif" fontSize="11">{"0V early MY24 NA"}</text>
      <text x="34" y="404" fill="#8D928E" fontFamily="var(--font-body), sans-serif" fontSize="11">{"+ RHWK-004 13 ft dash knob"}</text>
      <rect x="602" y="28" width="262" height="388" rx="8" fill="#181A19" stroke="#A8945A" strokeWidth="2" />
      <text x="733" y="54" textAnchor="middle" fill="#ECEDEB" fontFamily="var(--font-body), sans-serif" fontSize="13" fontWeight="700">{"Rear Bumper 7-Pin NAS"}</text>
      <text x="733" y="72" textAnchor="middle" fill="#8D928E" fontFamily="var(--font-body), sans-serif" fontSize="11">{"Right of hitch receiver"}</text>
      <line x1="566" y1="110" x2="602" y2="110" stroke="#A8945A" strokeWidth="2.5" />
      <line x1="618" y1="84" x2="848" y2="84" stroke="#262927" />
      <text x="620" y="108" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"4-flat → 7-way adapter"}</text>
      <text x="620" y="136" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"Pin 1"}</text>
      <text x="678" y="136" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"Chassis ground stud"}</text>
      <text x="620" y="162" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="700">{"Pin 2"}</text>
      <text x="678" y="162" fill="#ECEDEB" fontFamily="var(--font-body), sans-serif" fontSize="12" fontWeight="600">{"12 AWG electric brake"}</text>
      <text x="620" y="188" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"Pin 3"}</text>
      <text x="678" y="188" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"Tail / running lights"}</text>
      <text x="620" y="214" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"Pin 4"}</text>
      <text x="678" y="214" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"+12V aux charge"}</text>
      <text x="620" y="240" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"Pin 5"}</text>
      <text x="678" y="240" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"Left turn & stop"}</text>
      <text x="620" y="266" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"Pin 6"}</text>
      <text x="678" y="266" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"Right turn & stop"}</text>
      <text x="620" y="292" fill="#BFDCCB" fontFamily="var(--font-plex-mono), monospace" fontSize="12" fontWeight="600">{"Pin 7"}</text>
      <text x="678" y="292" fill="#B0B4B1" fontFamily="var(--font-body), sans-serif" fontSize="12">{"Reverse lamps"}</text>
      <rect x="618" y="318" width="230" height="78" rx="4" fill="#111312" stroke="#262927" />
      <text x="733" y="344" textAnchor="middle" fill="#ECEDEB" fontFamily="var(--font-body), sans-serif" fontSize="12" fontWeight="600">{"Left NATO socket"}</text>
      <text x="733" y="366" textAnchor="middle" fill="#8D928E" fontFamily="var(--font-plex-mono), monospace" fontSize="11">{"Independent of TRM 0x06BB"}</text>
      <text x="733" y="386" textAnchor="middle" fill="#8D928E" fontFamily="var(--font-body), sans-serif" fontSize="11">{"Not part of trailer lighting path"}</text>
    </svg>
    </>
  );
}
