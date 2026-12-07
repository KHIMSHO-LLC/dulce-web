/** /llms-full-fr.txt: the whole site's text in this language (lib/llms.ts). */
import { llmsFull, textResponse } from "@/lib/llms";

export const dynamic = "force-static";

export async function GET() {
  return textResponse(await llmsFull("fr"));
}
