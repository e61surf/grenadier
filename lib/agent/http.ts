import { describedByLink, markdownLink } from "@/lib/agent/paths";

const AGENT_HEADERS = {
  "Access-Control-Allow-Origin": "*",
};

export function markdownResponse(body: string, htmlPath: string, negotiated: boolean): Response {
  return new Response(body, {
    headers: {
      ...AGENT_HEADERS,
      "Cache-Control": negotiated ? "private, no-store" : "public, max-age=300",
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: markdownLink(htmlPath),
    },
  });
}

export function jsonResponse(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: {
      ...AGENT_HEADERS,
      "Cache-Control": status === 200 ? "public, max-age=300" : "no-store",
      Link: describedByLink(),
    },
  });
}

export function llmsResponse(body: string): Response {
  return new Response(body, {
    headers: {
      ...AGENT_HEADERS,
      "Cache-Control": "public, max-age=300",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
