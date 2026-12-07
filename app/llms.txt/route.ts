import { llmsResponse } from "@/lib/agent/http";
import { renderLlmsTxt } from "@/lib/agent/llms";

export function GET() {
  return llmsResponse(renderLlmsTxt());
}
