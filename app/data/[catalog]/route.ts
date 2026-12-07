import { jsonResponse } from "@/lib/agent/http";
import { catalogResponseBody } from "@/lib/agent/records";

export function GET(_request: Request, context: { params: Promise<{ catalog: string }> }) {
  return context.params.then(({ catalog }) => {
    const body = catalogResponseBody(catalog);
    if (!body) {
      return jsonResponse({ error: "Unknown catalog. See /llms.txt." }, 404);
    }
    return jsonResponse(body);
  });
}
