import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { ArchitectureView } from "@/components/portal/architecture-view";

export const metadata: Metadata = { title: "Architecture", alternates: markdownAlternate("/architecture.md") };

export default function ArchitecturePage() {
  return <ArchitectureView />;
}
