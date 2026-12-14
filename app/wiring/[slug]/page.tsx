import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortalMain } from "@/components/portal/portal-main";
import { WiringCredit } from "@/components/portal/wiring-credit";
import { WiringStage } from "@/components/portal/wiring-stage";
import { WIRING_CATALOG, groupOf, sectionById, sheetBySlug, variantLabel } from "@/lib/portal/wiring";

export function generateStaticParams() {
  return WIRING_CATALOG.sheets.map((sheet) => ({ slug: sheet.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const sheet = sheetBySlug(slug);
  if (!sheet) return { title: "Wiring sheet" };
  const where = [sheet.ph ? `PH-${sheet.ph}` : "", variantLabel(sheet)].filter(Boolean).join(", ");
  return {
    title: sheet.title,
    description: `${sheet.title}${where ? ` (${where})` : ""}. Community drawing by koshari-dev, from grenwiring-svg at ${WIRING_CATALOG.sha.slice(0, 7)}. Not covered by this site's MIT or CC BY 4.0 licenses.`,
  };
}

export default async function WiringSheetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sheet = sheetBySlug(slug);
  if (!sheet) notFound();
  const section = sectionById(sheet.sectionId);
  const group = groupOf(sheet);
  const variant = group.variants.find((item) => item.sheets.some((page) => page.slug === sheet.slug));
  const failed = WIRING_CATALOG.renderFailures.some((failure) => failure.file === sheet.upstreamPath);

  return (
    <PortalMain>
      <article className="tab-panel doc">
        <header className="doc-head">
          <p className="wiring-crumb">
            <Link href="/wiring">Wiring</Link>
            {section ? (
              <>
                {" / "}
                <Link href={`/wiring#section-${section.id}`}>{section.title}</Link>
              </>
            ) : null}
          </p>
          <h1>{sheet.title}</h1>
          <p className="muted">
            {sheet.ph ? <span className="mono">PH-{sheet.ph}</span> : <span>{sheet.filename}</span>}
            {variantLabel(sheet) ? ` · ${variantLabel(sheet)}` : ""}
            {variant && variant.sheets.length > 1 ? ` · page ${sheet.page} of ${variant.sheets.length}` : ""}
          </p>
        </header>

        {group.variants.length > 1 || (variant && variant.sheets.length > 1) ? (
          <div className="wiring-variants">
            {group.variants.map((item) => (
              <Link
                key={item.key}
                href={item.sheets[0].href}
                className="wiring-chip"
                aria-current={item.sheets.some((page) => page.slug === sheet.slug) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            {variant && variant.sheets.length > 1
              ? variant.sheets.map((page) => (
                  <Link key={page.slug} href={page.href} className="wiring-chip" aria-current={page.slug === sheet.slug ? "page" : undefined}>
                    Page {page.page}
                  </Link>
                ))
              : null}
          </div>
        ) : null}

        <WiringCredit sheet={sheet} />
        {failed ? (
          <p className="wiring-stage-error">This file did not render in the import check. The upstream copy is linked above.</p>
        ) : null}
        <WiringStage src={sheet.src} title={sheet.title} width={sheet.width} height={sheet.height} />
      </article>
    </PortalMain>
  );
}
