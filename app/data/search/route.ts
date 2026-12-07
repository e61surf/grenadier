import { jsonResponse } from "@/lib/agent/http";
import { searchPortal } from "@/lib/portal/search";

const MAX_QUERY = 200;
const MAX_HITS = 200;

export function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (!query) {
    return jsonResponse({ error: "Pass q. Example: /data/search?q=0xF190" }, 400);
  }
  if (query.length > MAX_QUERY) {
    return jsonResponse({ error: `q must be ${MAX_QUERY} characters or fewer.` }, 400);
  }
  const hits = searchPortal(query, MAX_HITS);
  return jsonResponse({ query, count: hits.length, hits });
}
