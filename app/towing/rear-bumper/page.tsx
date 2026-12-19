import type { Metadata } from "next";
import { PortalMain } from "@/components/portal/portal-main";
import { RearBumperGuide } from "@/components/portal/markup/rear-bumper-guide";
import { REAR_BUMPER_SOURCE } from "@/lib/portal/rear-bumper";

export const metadata: Metadata = {
  title: "Rear bumper corner removal",
  description: `Removing the right rear bumper corner on an INEOS Grenadier: end cap, steel bracket, corner section, and parking-sensor plug. Steps summarized from a post by ${REAR_BUMPER_SOURCE.author} on ${REAR_BUMPER_SOURCE.site}, with their photos.`,
};

export default function RearBumperPage() {
  return (
    <PortalMain>
      <article className="tab-panel doc">
        <RearBumperGuide />
      </article>
    </PortalMain>
  );
}
