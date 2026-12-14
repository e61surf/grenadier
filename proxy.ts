import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prefersMarkdown } from "@/lib/agent/negotiate";
import { alternateLink, sectionByHtmlPath, sectionByMarkdownPath } from "@/lib/agent/paths";
import { TAB_DESTINATIONS } from "@/lib/portal/sections";

function isDocumentLike(request: NextRequest) {
  const dest = request.headers.get("sec-fetch-dest");
  return dest === null || dest === "document";
}

function rewriteMarkdown(request: NextRequest, sectionId: string) {
  const url = request.nextUrl.clone();
  url.pathname = `/agent/md/${sectionId}`;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-agent-public-path", request.nextUrl.pathname);
  return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const tab = request.nextUrl.searchParams.get("tab");
  if (tab && (pathname === "/" || pathname === "/index.html")) {
    const destination = TAB_DESTINATIONS[tab.toLowerCase()];
    if (destination) {
      const url = request.nextUrl.clone();
      url.pathname = destination;
      url.searchParams.delete("tab");
      return NextResponse.redirect(url);
    }
  }

  if (!isDocumentLike(request)) return NextResponse.next();

  const markdownSection = sectionByMarkdownPath(pathname);
  if (markdownSection) {
    return rewriteMarkdown(request, markdownSection.id);
  }

  const htmlSection = sectionByHtmlPath(pathname);
  if (!htmlSection) return NextResponse.next();

  if (prefersMarkdown(request.headers.get("accept"))) {
    return rewriteMarkdown(request, htmlSection.id);
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  response.headers.set("Link", alternateLink(htmlSection.markdownPath));
  return response;
}

export const config = {
  matcher: [
    "/",
    "/index.html",
    "/architecture",
    "/wiring",
    "/heritage",
    "/uds",
    "/tools",
    "/towing",
    "/audio",
    "/references",
    "/index.md",
    "/architecture.md",
    "/wiring.md",
    "/heritage.md",
    "/uds.md",
    "/tools.md",
    "/towing.md",
    "/audio.md",
    "/references.md",
  ],
};
