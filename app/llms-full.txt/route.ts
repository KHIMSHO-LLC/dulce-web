/** /llms-full.txt: the whole site's text in English (lib/llms.ts). Other languages: /llms-full-<locale>.txt. */
import { llmsFull, textResponse } from "@/lib/llms";

export const dynamic = "force-static";

export async function GET() {
  return textResponse(await llmsFull("en"));
}
