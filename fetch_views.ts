import fs from "fs";
import { pengameBattles } from "./src/data/pengameBattles";
import { gzoneBattles } from "./src/data/gzone";
import { talkIsCheapSeries } from "./src/data/talkIsCheap";
import { archiveMcBattles } from "./src/data/archiveMcProfiles";
import { prizefighterVideos } from "./src/data/prizefighterVideos";

const pengameBattlesPath = "src/data/pengameBattles.ts";
const gzoneBattlesPath = "src/data/gzone.ts";

function getVideoId(videoUrl?: string | null): string | null {
  if (!videoUrl) return null;

  const url = new URL(videoUrl);
  if (url.hostname.includes("youtu.be")) return url.pathname.slice(1) || null;
  return url.searchParams.get("v");
}

function formatViews(views: number) {
  if (views >= 1000) return `${Math.round(views / 1000)}k`;
  return views.toString();
}

function formatGzoneViews(views: number) {
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
  return views.toString();
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function replaceBattleViews(source: string, battleId: string, views: string): string {
  const idMatch = source.match(new RegExp(`\\r?\\n\\s*\\{\\r?\\n\\s*"id": "${escapeRegExp(battleId)}"`));
  if (!idMatch?.index) return source;

  const start = idMatch.index;
  const nextBattle = source.slice(start + idMatch[0].length).search(/\r?\n\s*\{\r?\n\s*"id": "/);
  const end = nextBattle === -1 ? source.length : start + idMatch[0].length + nextBattle;
  const original = source.slice(start, end);
  const updated = /"views":/.test(original)
    ? original.replace(/("views":\s*)("[^"]*"|null|\d+)/, `$1"${views}"`)
    : original.replace(/("videoUrl":\s*(?:"[^"]*"|\r?\n\s*"[^"]*"),)(\r?\n)/, `$1$2    "views": "${views}",$2`);

  return source.slice(0, start) + updated + source.slice(end);
}

function replaceGzoneBattleViews(source: string, episode: string, views: string): string {
  return source.replace(
    new RegExp(`(makeBattle\\("${escapeRegExp(episode)}",\\s*"[^"]+",\\s*"[^"]+",\\s*)"[^"]*"`),
    `$1"${views}"`,
  );
}

async function fetchViews() {
  const prizefighterIndex = process.argv.indexOf("--prizefighter");
  if (prizefighterIndex !== -1) {
    const archivePath = "src/data/archiveVideoViews.json";
    const archiveViews: Record<string, number> = JSON.parse(fs.readFileSync(archivePath, "utf8"));
    const pfIds = [...new Set(Object.values(prizefighterVideos).filter((id): id is string => Boolean(id)))];
    let updated = 0;
    let failed = 0;
    for (const videoId of pfIds) {
      try {
        const response = await fetch(`https://returnyoutubedislikeapi.com/votes?videoId=${videoId}`, { signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();
        if (!Number.isFinite(json.viewCount) || json.viewCount < 0) throw new Error("Invalid count");
        archiveViews[videoId] = json.viewCount;
        updated++;
        console.log(`Prizefighter ${videoId}: ${json.viewCount.toLocaleString("en-GB")} views`);
      } catch (error) {
        failed++;
        console.error(`Prizefighter ${videoId}: Error ${error}`);
      }
    }
    fs.writeFileSync(archivePath, JSON.stringify(archiveViews, null, 2) + "\n");
    console.log(`Done: ${updated}/${pfIds.length} updated, ${failed} failed.`);
    if (failed > 0) process.exitCode = 1;
    return;
  }
  const talkIsCheapIndex = process.argv.indexOf("--talk-is-cheap");
  if (talkIsCheapIndex === -1) {
    const archivePath = "src/data/archiveVideoViews.json";
    const archiveViews: Record<string, number> = JSON.parse(fs.readFileSync(archivePath, "utf8"));
    const archiveIds = [...new Set(archiveMcBattles.map(b => getVideoId(b.videoUrl)).filter((id): id is string => Boolean(id)))];
    for (const videoId of archiveIds) {
      try {
        const response = await fetch(`https://returnyoutubedislikeapi.com/votes?videoId=${videoId}`, { signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();
        if (!Number.isFinite(json.viewCount) || json.viewCount < 0) throw new Error("Invalid count");
        archiveViews[videoId] = json.viewCount;
        console.log(`Archive ${videoId}: ${json.viewCount} views`);
      } catch (error) {
        console.error(`Archive ${videoId}: Error ${error}`);
        process.exitCode = 1;
      }
    }
    fs.writeFileSync(archivePath, JSON.stringify(archiveViews, null, 2) + "\n");
  }
  {
    const viewsPath = "src/data/talkIsCheapViews.json";
    const stored: Record<string, number> = JSON.parse(fs.readFileSync(viewsPath, "utf8"));
    const videoIds = talkIsCheapIndex !== -1 && process.argv.length > talkIsCheapIndex + 1
      ? process.argv.slice(talkIsCheapIndex + 1)
      : [...new Set([
          ...Object.keys(stored),
          ...talkIsCheapSeries
            .flatMap((series) => series.battles.map(([, , videoId]) => videoId)),
        ])];
    if (!videoIds.length || videoIds.some((id) => !/^[\w-]{11}$/.test(id))) {
      throw new Error("Provide valid video IDs after --talk-is-cheap");
    }
    let failed = false;
    for (const videoId of videoIds) {
      try {
        const response = await fetch(`https://returnyoutubedislikeapi.com/votes?videoId=${videoId}`, { signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();
        if (typeof json.viewCount !== "number" || !Number.isFinite(json.viewCount) || json.viewCount < 0) {
          throw new Error("Missing or invalid view count");
        }
        stored[videoId] = json.viewCount;
        console.log(`${videoId}: ${json.viewCount.toLocaleString("en-GB")} views`);
      } catch (error) {
        failed = true;
        console.error(`${videoId}: ${error instanceof Error ? error.message : "Fetch failed"}`);
      }
    }
    fs.writeFileSync(viewsPath, JSON.stringify(stored, null, 2) + "\n");
    if (failed) process.exitCode = 1;
    if (talkIsCheapIndex !== -1) return;
  }
  let pengameSource = fs.readFileSync(pengameBattlesPath, "utf8");
  let gzoneSource = fs.readFileSync(gzoneBattlesPath, "utf8");
  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const battlesBySeason = new Map<string, Array<(typeof pengameBattles)[number] & { videoId: string }>>();

  for (const battle of pengameBattles) {
    const videoId = getVideoId(battle.videoUrl);
    if (!videoId) continue;

    const season = String(battle.season);
    battlesBySeason.set(season, [...(battlesBySeason.get(season) ?? []), { ...battle, videoId }]);
  }

  for (const [season, battles] of Array.from(battlesBySeason.entries()).sort(([a], [b]) => a.localeCompare(b))) {
    console.log(`\nSeason ${season}`);

    for (const battle of battles) {
      const url = `https://returnyoutubedislikeapi.com/votes?videoId=${battle.videoId}`;

      try {
        const response = await fetch(url);
        const json = await response.json();
        const views = formatViews(Number(json.viewCount));

        pengameSource = replaceBattleViews(pengameSource, battle.id, views);
        console.log(`${battle.customEp ?? battle.id}: ${battle.videoUrl} -> ${views}`);
      } catch {
        console.log(`${battle.customEp ?? battle.id}: ${battle.videoUrl} -> Error`);
      }
    }
  }

  console.log("\nGzone Season 1");

  for (const battle of gzoneBattles) {
    const videoId = getVideoId(battle.videoUrl);
    if (!videoId) continue;

    const url = `https://returnyoutubedislikeapi.com/votes?videoId=${videoId}`;

    try {
      const response = await fetch(url);
      const json = await response.json();
      const views = formatGzoneViews(Number(json.viewCount));

      gzoneSource = replaceGzoneBattleViews(gzoneSource, battle.customEp ?? battle.id, views);
      console.log(`${battle.customEp ?? battle.id}: ${battle.videoUrl} -> ${views}`);
    } catch {
      console.log(`${battle.customEp ?? battle.id}: ${battle.videoUrl} -> Error`);
    }
  }

  pengameSource = pengameSource.replace(
    /export const lastUpdated = "[^"]+";/,
    `export const lastUpdated = "${today}";`,
  );
  fs.writeFileSync(pengameBattlesPath, pengameSource);
  fs.writeFileSync(gzoneBattlesPath, gzoneSource);
}

fetchViews();
