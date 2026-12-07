import type { Metadata } from "next";
import { markdownAlternate } from "@/lib/agent/paths";
import { ArchitectureView } from "@/components/portal/architecture-view";

export const metadata: Metadata = {
  title: { absolute: "Grenadier Technical Reference | Filbey & Associates / e61 Labs" },
  alternates: markdownAlternate("/index.md"),
};

export default function HomePage() {
  return <ArchitectureView />;
}
