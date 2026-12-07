type Link = readonly [label: string, href: string, note: string];

const GROUPS: { title: string; links: Link[] }[] = [
  {
    title: "Schematics",
    links: [
      ["TRM.svg, trailer module", "https://github.com/koshari-dev/grenwiring-svg/blob/main/TRM.svg", "Connector and loom for the Path A module and the Path B cavity"],
      ["Au_towing.svg, AU towing loom", "https://github.com/koshari-dev/grenwiring-svg/blob/main/Au_towing.svg", "AU socket and loom, for contrast with NA"],
      ["Interior Electrical Centre (IEC)", "https://github.com/koshari-dev/grenwiring-svg/blob/main/Grenadier_Interior_Electrical_Centre.svg", "Under-rear-seat fuses for the brake pigtail and Redarc mount"],
      ["Wiring viewer", "https://grenadierwiring.netlify.app", "Browse the TRM, towing, and IEC schematics"],
    ],
  },
  {
    title: "Install threads",
    links: [
      ["NA trailer brake controller install", "https://www.theineosforum.com/threads/na-trailer-brake-controller-install.12414979/", "Under-seat 4-wire pre-wire, TRM location, Redarc mount"],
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
      <p className="prose muted">Community schematics and install photos. None of it is OEM documentation, and the schematics repo has no license.</p>
      {GROUPS.map((group) => (
        <div key={group.title} className="space-y-2">
          <h3>{group.title}</h3>
          <ul className="link-list">
            {group.links.map(([label, href, note]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                  <span className="font-sans! max-w-[50%]">{note}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
