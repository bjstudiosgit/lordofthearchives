import { allMcs, getMcProfileHref, getMcProfileSlug, mcs, type MC } from "./mcs";
import { lordOfTheMicsBattles } from "./lordOfTheMics";
import talkIsCheapViews from "./talkIsCheapViews.json";
import { prizefighterBattles } from "./prizefighter";
import { formatBattleDate } from "./battleDates";
import { getTalkIsCheapBattleSlug, getTalkIsCheapClashData, talkIsCheapSeries } from "./talkIsCheap";
import clashMoneyBattles from "./clashMoneyData.json";
import { getClashMoneyClashData } from "./clashMoneyClashData";
import kotrBattles from "./kotrData.json";
import { pengameBattles } from "./pengameBattles";
import { gzoneBattles } from "./gzone";
import { parseViewCount } from "./viewCounts";
import archiveVideoViews from "./archiveVideoViews.json";
import { dontFlopBattles } from "./dontFlop";
import { urbanRoostersBattles, urbanRoostersName, urbanRoostersPath } from "./urbanRoosters";

const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const aliases: Record<string, string> = {
  "Ghetto (Ghetts)": "Ghetts",
  "Diesel (D Power)": "D Power",
  "Fergz": "ROMAN",
  "Roman (Fergz)": "ROMAN",
  "Swiftzz": "Swiftz",
  "Flawzz": "Flawz",
  "Tricky": "Trickyy",
  "Z,K": "Z.K",
  "RP": "TheRealRP",
  "Korrupt": "Korrupt Citizen",
  "Grams": "MARNI GRAMZ",
  "Marni Gramz": "MARNI GRAMZ",
  "Definin": "Defenin",
  "Leadership": "Lidaship",
};
export const getArchiveMcName = (name: string) => {
  const alias = Object.entries(aliases).find(([variant]) => normalize(variant) === normalize(name));
  return alias?.[1] ?? name;
};
const canonicalName = getArchiveMcName;
const archiveMcIds = new Map<string, string>();
export const getArchiveMcId = (name: string): string => {
  const cached = archiveMcIds.get(name);
  if (cached) return cached;
  const key = normalize(canonicalName(name));
  const id = mcs.find((mc) => [mc.name, mc.id, mc.slug].some((value) => normalize(value) === key))?.id
    ?? canonicalName(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  archiveMcIds.set(name, id);
  return id;
};
export const getArchiveMcHref = (name: string) => getMcProfileHref(getArchiveMcId(name));

export const getClashMoneyMcId = (name: string): string => {
  if (name.trim() === "JM") return "jm-clash-money";
  return getArchiveMcId(name);
};

export const getClashMoneyMcHref = (name: string): string => {
  if (name.trim() === "JM") return "/mc/jm-clash-money";
  return getArchiveMcHref(name);
};

interface ArchiveBattle {
  id: string;
  names: string[];
  event: string;
  date: string;
  yearOnly: boolean;
  dateLabel?: string;
  archiveHref: string;
  battleHref?: string;
  sides?: string[][];
  videoUrl?: string | null;
  views?: number;
  note?: string;
  winner?: string;
  winners?: string[];
  communityVerdict?: boolean;
  upcoming?: boolean;
}

const catalogueBattles: ArchiveBattle[] = [
  ...urbanRoostersBattles.map((battle): ArchiveBattle => {
    const isDraw = Boolean(battle.winner?.toLowerCase().includes("draw"));
    const validWinner =
      !isDraw && battle.winner && battle.winner !== "unknown"
        ? battle.winner
        : undefined;
    const winningSide = isDraw
      ? battle.sides.flat()
      : validWinner
        ? battle.sides.find(
            (side) =>
              side.join(" & ").toLowerCase() === validWinner.toLowerCase() ||
              (side.length === 1 && getArchiveMcId(side[0]) === getArchiveMcId(validWinner)),
          )
        : undefined;

    return {
      id: "uruk-" + battle.id,
      names: battle.sides.flat(),
      sides: battle.sides.map((side) => side.map(getArchiveMcId)),
      event: urbanRoostersName,
      date: battle.releaseDate,
      dateLabel: battle.releaseDate ? formatBattleDate(battle.releaseDate) + " (release)" : "Release date not verified",
      yearOnly: false,
      archiveHref: urbanRoostersPath,
      battleHref: battle.href,
      videoUrl: battle.videoUrl,
      views: battle.views,
      winner: winningSide && winningSide.length === 1 ? winningSide[0] : undefined,
      winners: winningSide,
    };
  }),
  {
    id: "tic-trappy-vs-zen",
    names: ["Trappy", "Zen"],
    event: "Talk Is Cheap · Clash of the Titans",
    date: "2027-01-29",
    yearOnly: false,
    archiveHref: "/talk-is-cheap",
    battleHref: "/talk-is-cheap/trappy-vs-zen",
    upcoming: true,
  },
  ...dontFlopBattles.map((battle): ArchiveBattle => ({
    id: battle.id, names: battle.sides.flat(),
    sides: battle.sides.map(side => side.map(getArchiveMcId)),
    event: "Dont Flop", date: battle.date, yearOnly: false,
    dateLabel: battle.date || "Date not verified",
    archiveHref: "/dont-flop", battleHref: `/dont-flop/${battle.slug}`,
    videoUrl: battle.videoUrl, views: battle.views,
    note: "Result not verified",
  })),
  ...lordOfTheMicsBattles.map((battle): ArchiveBattle => {
    const winnerName = battle.communityVerdict?.winner ?? battle.winner;
    const winner = winnerName && winnerName !== "unknown" && winnerName !== "draw"
      ? [battle.mc1, battle.mc2].find((name) => getArchiveMcId(name) === getArchiveMcId(winnerName))
      : undefined;
    return {
      id: battle.id,
      names: [battle.mc1, battle.mc2],
      event: `Lord of the Mics · ${battle.customEp}`,
      date: battle.date ?? "",
      yearOnly: Boolean(battle.date?.endsWith("-01-01")),
      archiveHref: "/lord-of-the-mics",
      battleHref: `/lord-of-the-mics/${battle.slug}`,
      videoUrl: battle.videoUrl,
      views: undefined as number | undefined,
      winner,
      communityVerdict: Boolean(battle.communityVerdict),
      note: battle.communityVerdict && winner
        ? `Community verdict: ${getArchiveMcName(winner)} wins`
        : battle.judgementSummary?.verdict ?? (winner ? `${getArchiveMcName(winner)} wins` : battle.statusNote),
    };
  }),
  ...talkIsCheapSeries.flatMap((series) => series.battles.map(([mc1, mc2, videoId]) => {
    const slug = getTalkIsCheapBattleSlug(mc1, mc2);
    const clashData = getTalkIsCheapClashData(slug);
    return {
      id: `tic-${videoId}`,
      names: [mc1, mc2],
      event: `Talk Is Cheap · ${series.name}`,
      date: series.date,
      yearOnly: false,
      archiveHref: "/talk-is-cheap",
      battleHref: `/talk-is-cheap/${slug}`,
      videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
      views: (talkIsCheapViews as Record<string, number>)[videoId],
      note: clashData?.statusNote ?? "Results await review",
      winner: clashData?.winner,
    };
  })),
  ...prizefighterBattles.map((battle): ArchiveBattle => {
    const sides =
      battle.format === "Multi-MC"
        ? [...battle.side1.split(" / "), ...battle.side2.split(" / ")].map((name) => [name])
        : [battle.side1.split(" / "), battle.side2.split(" / ")];
    const isDraw = Boolean(battle.winner?.toLowerCase().includes("draw"));
    const winners = isDraw && battle.format === "1v1" ? sides.flat() : undefined;
    const winner = !isDraw && battle.winner
      ? sides.flat().find((name) => getArchiveMcId(name) === getArchiveMcId(battle.winner!))
      : undefined;
    return {
      id: `pf-${battle.slug}`,
      names: [...new Set(sides.flat())],
      sides: sides.map((side) => side.map(getArchiveMcId)),
      event: `Prizefighter · ${battle.era} · ${battle.edition}`,
      date: battle.releaseDate ?? (battle.year ? `${battle.year.slice(0, 4)}-01-01` : ""),
      dateLabel: battle.releaseDate ? `${formatBattleDate(battle.releaseDate)} · YouTube release` : battle.year || "Year not recorded",
      yearOnly: !battle.releaseDate,
      archiveHref: "/prizefighter",
      battleHref: `/prizefighter/${battle.slug}`,
      videoUrl: battle.videoId ? `https://www.youtube.com/watch?v=${battle.videoId}` : undefined,
      views: typeof battle.views === 'string' ? parseViewCount(battle.views) : battle.views,
      winner,
      winners,
      note: battle.judgementSummary?.verdict ?? (winner ? `${getArchiveMcName(winner)} wins` : "Result not recorded"),
    };
  }),
  ...clashMoneyBattles.map((battle): ArchiveBattle => {
    const clashData = getClashMoneyClashData(battle.slug);
    const winner = clashData?.winner ? [...battle.mc1.split(" & "), ...battle.mc2.split(" & ")].find((name) => getClashMoneyMcId(name) === getClashMoneyMcId(clashData.winner!)) : undefined;
    const sides = [battle.mc1.split(" & "), battle.mc2.split(" & ")];
    return {
      id: battle.id,
      names: [...new Set(sides.flat())],
      sides: sides.map((side) => side.map(getClashMoneyMcId)),
      event: `Clash Money · ${battle.series}`,
      date: battle.releaseDate,
      dateLabel: `${formatBattleDate(battle.releaseDate)} · YouTube release`,
      yearOnly: false,
      archiveHref: "/clash-money",
      battleHref: `/clash-money/${battle.slug}`,
      videoUrl: battle.videoUrl,
      winner,
      note: clashData?.judgementSummary?.verdict ?? (clashData?.winner ? `${getArchiveMcName(clashData.winner)} wins` : battle.series === "Trials" ? "Clash Money Trials clash" : "Clash Money main stage clash"),
    };
  }),
  ...kotrBattles.map((battle): ArchiveBattle => {
    const sides = [battle.mc1.split(" & "), battle.mc2.split(" & ")];
    return {
      id: battle.id,
      names: [...new Set(sides.flat())],
      sides: sides.map((side) => side.map(getArchiveMcId)),
      event: battle.event ? `King of the Ronalds · ${battle.event}` : "King of the Ronalds",
      date: battle.releaseDate,
      dateLabel: `${formatBattleDate(battle.releaseDate)} · YouTube release`,
      yearOnly: false,
      archiveHref: "/king-of-the-ronalds",
      battleHref: `/king-of-the-ronalds/${battle.slug}`,
      videoUrl: battle.videoUrl,
      note: battle.verification ? `${battle.verification}${battle.notes ? ` · ${battle.notes}` : ""}` : "King of the Ronalds indexed clash",
    };
  }),
];
export const archiveMcBattles = catalogueBattles.map((battle) => ({
  ...battle,
  views: battle.views ?? (battle.videoUrl
    ? (archiveVideoViews as Record<string, number>)[(() => { try { const parsed = new URL(battle.videoUrl!); return parsed.hostname === "youtu.be" ? parsed.pathname.replace(/^\//, "") : (parsed.searchParams.get("v") ?? ""); } catch { return ""; } })()]
    : undefined),
  participants: battle.sides
    ? [...new Set(battle.sides.flat())]
    : [...new Set(battle.names.map(getArchiveMcId))],
}));

const profiles = new Map<string, MC>(allMcs.map((mc) => [mc.id, { ...mc }]));
for (const battle of archiveMcBattles) {
  battle.participants.forEach((id) => {
    const name = battle.names.find((name) => {
      if (battle.archiveHref === "/clash-money") return getClashMoneyMcId(name) === id;
      return getArchiveMcId(name) === id;
    }) ?? id;
    if (!profiles.has(id)) {
      const base = mcs.find((mc) => mc.id === id);
      profiles.set(id, {
        ...base,
        id, slug: getMcProfileSlug(id), name: base?.name ?? canonicalName(name),
        battles: 0, wins: 0, losses: 0, scoredBattles: 0,
        style: base?.style ?? "Unknown", image: base?.image ?? `/${id}.webp`,
        bio: base?.bio ?? `Catalogue profile for ${canonicalName(name)}. The appearances below document the matchups currently held in this archive. Battle results are shown where available.`,
      });
    }
    profiles.get(id)!.battles += 1;
    const winnerIds = battle.winners && battle.winners.length > 0 ? battle.winners.map(getArchiveMcId) : "winner" in battle && typeof battle.winner === "string" && battle.winner ? [getArchiveMcId(battle.winner)] : [];
    if (winnerIds.length > 0) {

      if (winnerIds.includes(id)) {
        profiles.get(id)!.wins += 1;
        profiles.get(id)!.scoredBattles = (profiles.get(id)!.scoredBattles ?? 0) + 1;
      } else {
        profiles.get(id)!.losses += 1;
        profiles.get(id)!.scoredBattles = (profiles.get(id)!.scoredBattles ?? 0) + 1;
      }
    }
  });
}

const mcViews = new Map<string, number>();
const addMcViews = (mcId: string, views: string | number | null | undefined) => {
  if (!mcId || !views) return;
  const count = typeof views === "number" ? views : parseViewCount(views);
  if (count <= 0) return;
  mcViews.set(mcId, (mcViews.get(mcId) || 0) + count);
};

for (const battle of pengameBattles) {
  if (battle.statusNote === "Cancelled" || battle.winner === "cancelled") continue;
  const views = parseViewCount(battle.views);
  if (views > 0) {
    if (battle.mc1) addMcViews(getArchiveMcId(battle.mc1), views);
    if (battle.mc2) addMcViews(getArchiveMcId(battle.mc2), views);
    if (battle.mc3) addMcViews(getArchiveMcId(battle.mc3), views);
    if (battle.mc4) addMcViews(getArchiveMcId(battle.mc4), views);
  }
}

for (const battle of gzoneBattles) {
  if (battle.statusNote === "Cancelled" || battle.winner === "cancelled") continue;
  const views = parseViewCount(battle.views);
  if (views > 0) {
    if (battle.mc1) addMcViews(getArchiveMcId(battle.mc1), views);
    if (battle.mc2) addMcViews(getArchiveMcId(battle.mc2), views);
    if (battle.mc3) addMcViews(getArchiveMcId(battle.mc3), views);
    if (battle.mc4) addMcViews(getArchiveMcId(battle.mc4), views);
  }
}

for (const battle of archiveMcBattles) {
  if (battle.views) {
    const participants = battle.sides
      ? [...new Set(battle.sides.flat())]
      : [...new Set(battle.names.map(getArchiveMcId))];
    for (const p of participants) {
      addMcViews(p, battle.views);
    }
  }
}

profiles.forEach((profile, id) => {
  profile.totalViews = mcViews.get(id) || 0;
  profile.points = (profile.wins * 3) - profile.losses;
});

export const allProfileMcs = [...profiles.values()].sort((a, b) => a.name.localeCompare(b.name));
export const isCatalogueOnlyMc = (id: string) => !allMcs.some((mc) => mc.id === id);
