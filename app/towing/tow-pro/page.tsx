import type { Metadata } from "next";
import { PortalMain } from "@/components/portal/portal-main";
import { TowProGuide } from "@/components/portal/markup/tow-pro-guide";
import { TOW_PRO_SOURCES } from "@/lib/portal/tow-pro";

export const metadata: Metadata = {
  title: "Redarc Tow-Pro Elite install",
  description: `Wiring a Redarc Tow-Pro Elite on a North American INEOS Grenadier with the factory tow package. Steps summarized from posts on ${TOW_PRO_SOURCES.site}, including the under-seat pigtail, the dead brake trigger, and the diode at the trailer module.`,
};

export default function TowProPage() {
  return (
    <PortalMain>
      <article className="tab-panel doc">
        <TowProGuide />
      </article>
    </PortalMain>
  );
}
