import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { ReferencesBrowser } from "@/components/portal/references-browser";
import { PortalMain } from "@/components/portal/portal-main";

export const metadata: Metadata = { title: "Sources", alternates: markdownAlternate("/references.md") };

export default function ReferencesPage() {
  return (
    <PortalMain>
      <ReferencesBrowser />
    </PortalMain>
  );
}
