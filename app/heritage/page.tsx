import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { HeritageSection } from "@/components/portal/markup/heritage-section";
import { PortalMain } from "@/components/portal/portal-main";

export const metadata: Metadata = { title: "Heritage", alternates: markdownAlternate("/heritage.md") };

export default function HeritagePage() {
  return (
    <PortalMain>
      <HeritageSection />
    </PortalMain>
  );
}
