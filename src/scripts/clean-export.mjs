import { readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUT_DIR = path.resolve(__dirname, "..", "..", "out");

/**
 * Prepare the Next.js static export (`out/`) for Cloudflare Workers Static Assets:
 * - Preserve `out/404.html` so `not_found_handling: "404-page"` serves the custom 404 page with HTTP 404.
 * - Preserve all `.html` pages and primary `<route>.txt` RSC Flight payloads used by App Router `<Link>` navigation.
 * - Remove redundant `_not-found` routes and granular `__next.*` per-segment prefetch cache files so the static
 *   export stays comfortably under Cloudflare Workers Free Plan's 20,000-file limit (~6,800 files instead of ~31,000).
 */
const rootTargets = [
  path.join(OUT_DIR, "404"),
  path.join(OUT_DIR, "_not-found"),
  path.join(OUT_DIR, "_not-found.html"),
  path.join(OUT_DIR, "_not-found.txt"),
];

async function pruneNextSegmentCache(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }

  await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dir, entry.name);

      if (entry.name.startsWith("__next.")) {
        await rm(fullPath, { recursive: true, force: true });
        return;
      }

      if (entry.isDirectory()) {
        await pruneNextSegmentCache(fullPath);
        try {
          const remaining = await readdir(fullPath);
          if (remaining.length === 0) {
            await rm(fullPath, { recursive: true, force: true });
          }
        } catch {
          // ignore
        }
      }
    }),
  );
}

await Promise.all(
  rootTargets.map(async (target) => {
    try {
      await rm(target, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }),
);

await pruneNextSegmentCache(OUT_DIR);
