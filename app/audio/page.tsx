import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { AudioSection } from "@/components/portal/markup/audio-section";
import { PortalMain } from "@/components/portal/portal-main";

export const metadata: Metadata = { title: "Audio", alternates: markdownAlternate("/audio.md") };

export default function AudioPage() {
  return (
    <PortalMain>
      <AudioSection />
    </PortalMain>
  );
}
