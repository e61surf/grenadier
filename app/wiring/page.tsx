import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { PortalMain } from "@/components/portal/portal-main";
import { WiringBrowse } from "@/components/portal/wiring-index";

export const metadata: Metadata = {
  title: "Wiring",
  description:
    "Community Grenadier wiring schematics and workshop sheets, hosted on this site with attribution. Third-party drawings, not covered by the site's MIT or CC BY 4.0 licenses.",
  alternates: markdownAlternate("/wiring.md"),
};

type SearchParams = Record<string, string | string[] | undefined>;

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function WiringPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  return (
    <PortalMain>
      <WiringBrowse
        query={one(params.q)}
        drive={one(params.drive)}
        body={one(params.body)}
        kind={one(params.kind)}
        module={one(params.module)}
        bus={one(params.bus)}
      />
    </PortalMain>
  );
}
