import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { ToolsSection } from "@/components/portal/markup/tools-section";
import { PortalMain } from "@/components/portal/portal-main";

export const metadata: Metadata = { title: "Tools", alternates: markdownAlternate("/tools.md") };

export default function ToolsPage() {
  return (
    <PortalMain>
      <ToolsSection />
    </PortalMain>
  );
}
