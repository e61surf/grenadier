import { jsonResponse, markdownResponse } from "@/lib/agent/http";
import { renderSectionMarkdown } from "@/lib/agent/markdown";
import { sectionById } from "@/lib/agent/paths";

export function GET(request: Request, context: { params: Promise<{ section: string }> }) {
  return context.params.then(async ({ section }) => {
    const meta = sectionById(section);
    const body = renderSectionMarkdown(section);
    if (!meta || !body) {
      return jsonResponse({ error: "Unknown section. See /llms.txt." }, 404);
    }
    const publicPath = request.headers.get("x-agent-public-path") ?? "";
    const negotiated = !publicPath.endsWith(".md");
    return markdownResponse(body, meta.htmlPath, negotiated);
  });
}
