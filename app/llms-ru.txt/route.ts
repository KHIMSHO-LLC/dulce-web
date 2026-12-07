/** /llms-ru.txt: index for AI assistants in this language (lib/llms.ts). */
import { llmsIndex, textResponse } from "@/lib/llms";

export const dynamic = "force-static";

export async function GET() {
  return textResponse(await llmsIndex("ru"));
}
