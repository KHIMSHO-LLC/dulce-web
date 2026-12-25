// Runs after `next build`: copies the prerendered pages (and the big text / image routes)
// to public/_pages, so Vercel serves them as static files. Why: lib/staticPages.ts.
// Fails the build when a page the proxy rewrites to was not built, or the other way round.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// The site's own modules use the "@/" alias and no file extensions.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) {
      return next(pathToFileURL(join(root, `${specifier.slice(2)}.ts`)).href, context);
    }
    return next(specifier, context);
  },
});

const { STATIC_PAGES, STATIC_PAGES_DIR } = await import("../lib/staticPages.ts");

type Manifest = { routes: Record<string, { srcRoute: string | null; initialRevalidateSeconds: number | false }> };
const manifest = JSON.parse(readFileSync(join(root, ".next/prerender-manifest.json"), "utf8")) as Manifest;
// `next build` leaves the pages in .next/server/app. On Vercel the Next.js adapter has moved
// them to .next/output/functions by the time this runs.
const LAYOUTS = [
  { dir: join(root, ".next/server/app"), suffix: "" },
  { dir: join(root, ".next/output/functions"), suffix: ".prerender-fallback" },
];
const out = join(root, "public", STATIC_PAGES_DIR);
rmSync(out, { recursive: true, force: true });

function copy(path: string, ext: ".html" | ".body", to: string) {
  const from = LAYOUTS.map(({ dir, suffix }) => join(dir, `${path}${suffix}${ext}`)).find((f) => existsSync(f));
  if (!from) throw new Error(`static-pages: no built file for ${path} (did Next.js or Vercel move its output?)`);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
}

const pages = new Set<string>();
let files = 0;
for (const [path, route] of Object.entries(manifest.routes)) {
  if (route.initialRevalidateSeconds !== false) continue;
  if (route.srcRoute?.startsWith("/[locale]")) {
    pages.add(path);
    copy(path, ".html", join(out, `${path}.html`));
  } else if (/^\/(og\/[^/]+\.png|llms[^/]*\.txt)$/.test(path)) {
    // Same paths as the `beforeFiles` rewrites in next.config.ts.
    files++;
    copy(path, ".body", join(out, path));
  }
}

const missing = [...STATIC_PAGES].filter((p) => !pages.has(p));
const unlisted = [...pages].filter((p) => !STATIC_PAGES.has(p));
if (missing.length || unlisted.length || files === 0) {
  console.error("static-pages: lib/staticPages.ts and the build differ.");
  if (missing.length) console.error(`  listed but not built (would be a 404): ${missing.join(", ")}`);
  if (unlisted.length) console.error(`  built but not listed (would use ISR reads): ${unlisted.join(", ")}`);
  process.exit(1);
}
console.log(`static-pages: ${pages.size} pages and ${files} other files in public/${STATIC_PAGES_DIR}`);
