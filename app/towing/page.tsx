import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { TowingIntro } from "@/components/portal/markup/towing-intro";
import { TowingQuirks } from "@/components/portal/markup/towing-quirks";
import { TowingVisuals } from "@/components/portal/markup/towing-visuals";
import { TowLab } from "@/components/portal/tow-lab";
import { OrggDiySection } from "@/components/portal/orgg-diy-panel";
import { BomBuilder } from "@/components/portal/bom-builder";
import { PortalMain } from "@/components/portal/portal-main";

export const metadata: Metadata = { title: "Towing", alternates: markdownAlternate("/towing.md") };

export default function TowingPage() {
  return (
    <PortalMain>
      <section id="tab-trm" className="tab-panel doc">
        <TowingIntro />
        <TowLab />
        <TowingQuirks />
        <OrggDiySection />
        <BomBuilder />
        <TowingVisuals />
      </section>
    </PortalMain>
  );
}
