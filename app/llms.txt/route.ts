/** /llms.txt: English index for AI assistants (lib/llms.ts). */
import { llmsIndex, textResponse } from "@/lib/llms";

export const dynamic = "force-static";

export async function GET() {
  return textResponse(await llmsIndex("en"));
}
