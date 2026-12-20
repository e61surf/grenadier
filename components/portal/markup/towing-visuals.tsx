import Link from "next/link";
import { REAR_BUMPER_PATH } from "@/lib/portal/rear-bumper";
import { TOW_PRO_PATH } from "@/lib/portal/tow-pro";
import { sheetByFilename, sheetsForEcu, variantLabel } from "@/lib/portal/wiring";

type LinkItem = readonly [label: string, href: string, note: string];

function named(filename: string) {
  const sheet = sheetByFilename(filename);
  if (!sheet) throw new Error(`Missing wiring sheet ${filename}`);
  return sheet;
}

const trm = named("TRM.svg");
const au = named("Au_towing.svg");
const iec = named("Grenadier_Interior_Electrical_Centre.svg");
const power = named("Power_Schematic_MY24MOD_with_Redarc.BCDC_V1.svg");
const trmSheet = sheetsForEcu("TRM").find((sheet) => sheet.kind === "workshop" && sheet.drive === "LHD" && sheet.body === "SW");

const GROUPS: { title: string; links: LinkItem[] }[] = [
  {
    title: "Guides",
    links: [
      ["Rear bumper corner removal", REAR_BUMPER_PATH, "Right rear corner, step by step, with 14 forum photos"],
      ["Redarc Tow-Pro Elite install", TOW_PRO_PATH, "NA factory tow package: pigtail, dead trigger, diode, calibration, with diagrams"],
    ],
  },
  {
    title: "Schematics",
    links: [
      [trm.title + ", trailer module", trm.href, "Connector and loom for the Path A module and the Path B cavity"],
      ["View upstream: TRM.svg", trm.upstreamUrl, "Same file at the pinned commit"],
      ...(trmSheet
        ? [[`Workshop TRM sheet, ${variantLabel(trmSheet)}`, trmSheet.href, "7-pin trailer module from the workshop set"] as LinkItem,
           ["View upstream: workshop TRM", trmSheet.upstreamUrl, "Pinned workshop sheet"] as LinkItem]
        : []),
      [au.title, au.href, "AU socket and loom, for contrast with NA"],
      ["View upstream: Au_towing.svg", au.upstreamUrl, "Same file at the pinned commit"],
      [iec.title, iec.href, "Under-rear-seat fuses for the brake pigtail and Redarc mount"],
      ["View upstream: IEC", iec.upstreamUrl, "Same file at the pinned commit"],
      [power.title, power.href, "MY24 power schematic with a Redarc BCDC"],
      ["View upstream: Redarc power schematic", power.upstreamUrl, "Same file at the pinned commit"],
      ["All towing sheets", "/wiring?q=trailer", "TRM, towing looms, and power drawings on this site"],
      ["Upstream viewer", "https://grenadierwiring.netlify.app", "The original hosted viewer"],
    ],
  },
  {
    title: "Install threads",
    links: [
      ["NA trailer brake controller install", "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/", "Under-seat 4-wire pre-wire, TRM location, Redarc mount"],
      ["Redarc Tow-Pro LINK", "https://www.theineosforum.com/threads/redarc-tow-pro-link.12422803/", "LINK discussion; NA fit is not plug-and-play"],
      ["Tow-Pro LINK NA installs", "https://www.theineosforum.com/threads/brake-controller-tow-pro-link-by-red-arc-any-na-installs-out-there.12422790/", "Aptiv Deutsch-style connector, CURT 56475 splice, trailer test still open"],
      ["Same thread, page 13", "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-13", "Diode restore at the TRM pins: BLU/ORG pin 9 and VIO/ORG pin 2"],
      ["Same thread, page 9", "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/page-9", "Working Redarc with an EPDK beside the controller"],
      ["Redarc: diode or not?", "https://www.theineosforum.com/threads/redarc-diode-or-not.12422073/", "When the blocking diode is needed"],
      ["Brake controller trigger wire", "https://www.theineosforum.com/threads/brake-controller-trigger-wire.12419544/", "Confirms the TRM is in the right-rear quarter panel, not under the seat"],
      ["Installed 4-wire trailer harness", "https://www.theineosforum.com/threads/installed-4-wire-trailer-harness-on-truck.12417080/", "Right-rear trim access, BLU/ORG ID, Path B without an OEM TRM"],
    ],
  },
  {
    title: "Fuse maps, kits, and manuals",
    links: [
      ["FuseBoxInfo 2025", "https://fuseboxinfo.com/index.php/cars/113-ineos/6140-ineos-grenadier-2025-fuses", "FI14 trailer module, FI13/FI25 brake provision"],
      ["ORGG Grenadier trailer wiring kit", "https://offroadgearguys.com/products/orgg-grenadier-trailer-wiring-kit-easy-install", "ORGG-TW1 for the Grenadier, ORGG-TW2 for the Quartermaster"],
      ["Adventure Additions towing set-up", "https://adventureadditions.com.au/project/ineos-grenadier-towing-set-up/", "Redarc Tow-Pro, under-seat mounts and shunt (AU)"],
      ["REDARC EPDK-001 tech tip (PDF)", "https://www.the4wdshed.com/assets/brochures/EPDK-001.pdf", "Diode polarity"],
    ],
  },
];

export function TowingVisuals() {
  return (
    <section id="tow-install-visuals" className="doc-section">
      <h2>Further reading</h2>
      <p className="prose muted">Community schematics and install notes. The drawings are hosted here with attribution. They are not OEM documentation, and this site does not license them.</p>
      {GROUPS.map((group) => (
        <div key={group.title} className="space-y-2">
          <h3>{group.title}</h3>
          <ul className="link-list">
            {group.links.map(([label, href, note]) => (
              <li key={href}>
                {href.startsWith("/") ? (
                  <Link href={href}>
                    {label}
                    <span className="font-sans! max-w-[50%]">{note}</span>
                  </Link>
                ) : (
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                    <span className="font-sans! max-w-[50%]">{note}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
