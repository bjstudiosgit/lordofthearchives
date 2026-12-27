import { prizefighterVideos } from "./prizefighterVideos";
import releaseDates from "./prizefighterReleaseDates.json";
import archiveVideoViews from "./archiveVideoViews.json";
import { prizefighterClashData, type PrizefighterClashRecord } from "./prizefighterClashData";

export * from "./prizefighterClashData";

const videoReleaseDates: Record<string, { releaseDate: string }> = releaseDates;
const videoViewCounts: Record<string, number> = archiveVideoViews;

export interface PrizefighterEdition {
  era: "Classic" | "Ozone";
  edition: string;
  year: string;
  battles: {
    side1: string;
    side2: string;
    round: string;
    format: "1v1" | "Multi-MC";
    footage: string;
    videoId?: string;
    releaseDate?: string;
    views?: number;
  }[];
}

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const getLegacyPrizefighterBattleSlug = (
  edition: PrizefighterEdition, battle: PrizefighterEdition["battles"][number],
) => slugify(`${edition.era}-${edition.edition}-${edition.year}-${battle.side1}-vs-${battle.side2}-${battle.round}`);

export const getPrizefighterBattleSlug = (
  _edition: PrizefighterEdition, battle: PrizefighterEdition["battles"][number],
) => {
  const base = slugify(`${battle.side1}-vs-${battle.side2}`);
  return /rematch/i.test(battle.round) ? `${base}-rematch` : base;
};

type Matchup = [string, string, string, ("1v1" | "Multi-MC")?, string?];
const edition = (
  era: PrizefighterEdition["era"], name: string, year: string,
  footage: string, matchups: Matchup[],
): PrizefighterEdition => ({
  era, edition: name, year,
  battles: matchups.map(([side1, side2, round, format = "1v1", status]) => {
    const videoId =
      prizefighterVideos[`${era}|${name}|${side1}|${side2}|${round}`] ??
      prizefighterVideos[`${era}|${name}|${side1}|${side2}`];
    return {
      side1, side2, round, format, footage: status ?? footage,
      videoId,
      releaseDate: videoId ? videoReleaseDates[videoId]?.releaseDate : undefined,
      views: videoId ? videoViewCounts[videoId] : undefined,
    };
  }),
});

// Matchups and availability supplied for the archive. No results or recording URLs supplied.
export const prizefighterEditions: PrizefighterEdition[] = [
  edition("Classic", "Prizefighter 1", "2013", "Silk City Radio YouTube video", [
    ["Gritz", "BDot U", "Opening round"],
    ["Jmarnz", "Rhema", "Opening round"],
    ["Hatcha", "LZ", "Opening round"],
    ["Adzie", "Young Stones", "Opening round"],
    ["Jmarnz", "Rhema", "Opening round rematch"],
    ["LZ", "Hatcha", "Rematch"],
    ["Gritz", "LZ", "Semi-final"],
    ["Jmarnz", "Young Stones", "Semi-final"],
    ["LZ", "Gritz", "Semi-final rematch"],
    ["Jmarnz", "Gritz", "Final"],
    ["Gritz / Jmarnz / LZ / Young Stones", "Hatcha / Rhema / Adzie / BDot U", "Royal Rumble", "Multi-MC"],
  ]),
  edition("Classic", "Prizefighter 2", "2014", "Silk City Radio YouTube video", [
    ["Trappy", "JNG", "Opening round"],
    ["Mennz", "Fumez", "Opening round"],
    ["Izzie Gibbs", "Grimsta", "Opening round"],
    ["Mez", "Darez", "Opening round"],
    ["Mez", "Trappy", "Semi-final"],
    ["Grimsta", "Mennz", "Semi-final"],
    ["Trappy", "Mez", "Semi-final rematch"],
    ["Grimsta", "Mennz", "Semi-final rematch"],
    ["Mez", "Grimsta", "Final"],
    ["Mez / Grimsta / Trappy / Mennz", "Izzie Gibbs / Fumez / Darez / JNG", "Royal Rumble", "Multi-MC"],
  ]),
  edition("Classic", "Prizefighter 3", "2014", "Silk City Radio YouTube video", [
    ["Tana", "OutzAudio", "Opening round"],
    ["Izzie Gibbs", "Eze", "Opening round"],
    ["ShyShy", "TDott", "Opening round"],
    ["Snipez", "Sykx", "Opening round"],
    ["ShyShy", "TDott", "Opening round rematch"],
    ["Tana", "Sykx", "Semi-final"],
    ["ShyShy", "Sykx", "Final", "1v1", "Playback Visuals YouTube video"],
    ["Tana / Sykx / ShyShy / Izzie Gibbs", "OutzAudio / Eze / TDott / Snipez", "Royal Rumble", "Multi-MC", "Playback Visuals YouTube video"],
    ["Chucky", "Syco", "Elite taster", "1v1", "Ozone Media YouTube video"],
  ]),
  edition("Classic", "Prizefighter 4", "2014", "Playback Visuals YouTube video", [
    ["Young Farky", "TashOne", "Opening round"],
    ["Kannan", "Brownz", "Opening round"],
    ["Fumez", "Kay", "Opening round"],
    ["Brownz", "Murkzy", "Clash"],
    ["Kannan", "Young Farky", "Clash"],
    ["Strika", "Kannan", "Clash"],
    ["Young Farky", "Fumez", "Clash"],
    ["Young Farky", "Fumez", "Rematch"],
  ]),
  edition("Classic", "Prizefighter 5", "2014", "Silk City Radio recording", [
    ["Big Hypes", "Nitro Clack", "Clash 1"],
    ["Iamone", "Statick", "Clash 2"],
    ["F.O.S", "Jakus", "Clash 3"],
    ["Suspect", "Tragicz", "Clash 4"],
    ["Nitro Clack", "Iamone", "Clash 5"],
    ["F.O.S", "Iamone", "Final"],
    ["Iamone / F.O.S / Nitro Clack", "Big Hypes / Jakus", "Royal Rumble", "Multi-MC"],
  ]),
  edition("Classic", "Prizefighter 6", "2015", "Playback Visuals YouTube video", [
    ["Lady Shocker", "Sykx", "Opening round"],
    ["GDot", "Strika", "Opening round"],
    ["GDot", "Adon", "Semi-final"],
    ["Chucky / Flawzz", "Sykx", "3-Way Semi-final", "Multi-MC"],
    ["GDot", "Flawzz", "Final"],
    ["GDot / Flawzz / Sykx", "Chucky / Strika / Lady Shocker / Adon", "Royal Rumble", "Multi-MC"],
  ]),
  edition("Classic", "Prizefighter 7", "2015", "Silk City Radio YouTube video", [
    ["Dotz", "LZ", "Opening round"],
    ["Ace", "ZK", "Opening round"],
    ["Swift / Swifty", "Forma", "3-Way Clash", "Multi-MC"],
    ["Flowen", "Dre", "Opening round"],
    ["LZ", "Ace", "Semi-final"],
    ["Swift", "Dre", "Semi-final"],
    ["Swift", "LZ", "Final"],
  ]),
  edition("Classic", "Prizefighter 8", "2015", "Radio audio", [
    ["Hoops", "Psolja", "Opening round", "1v1", "Playback Visuals YouTube video"],
    ["Kraftz", "Jay3", "Opening round", "1v1", "Playback Visuals YouTube video"],
    ["Psolja", "RdoubleG", "Semi-final", "1v1", "Playback Visuals YouTube video"],
    ["Firedon", "Jay3", "Final", "1v1", "Playback Visuals YouTube video"],
  ]),
  edition("Classic", "Prizefighter Live", "2015", "Ozone Media YouTube video", [
    ["Kannan", "Swift", "Live clash"],
    ["Beaney Bwoii", "Haughton", "Live clash"],
  ]),
  edition("Classic", "Prizefighter 1 Season 2", "2015", "Ozone Media YouTube video", [
    ["Origin", "Haughton", "Opening round"],
    ["Jdon", "Adubz", "Opening round"],
    ["Jdon", "Neonz", "Semi-final"],
    ["Haughton", "Ddot", "Semi-final"],
    ["Haughton", "Neonz", "Final"],
  ]),
  edition("Classic", "Prizefighter 2", "2016", "Ozone Media YouTube video", [
    ["YB", "ZK", "Group 1"],
    ["Tragicz", "CDot", "Group 1"],
    ["Rhema", "ASK", "Opening round"],
    ["PappaT", "Hoopa", "Opening round"],
    ["YB", "Tragicz", "Semi-final"],
    ["Rhema", "PappaT", "Semi-final"],
    ["Rhema", "YB", "Final"],
    ["ZK / CDot / YB", "Rhema / Hoopa", "Rumble", "Multi-MC"],
  ]),
  edition("Classic", "Elite", "2016", "Ozone Media YouTube video", [
    ["Chucky", "Firedon", "Elite taster"],
    ["Ace", "Tantskii", "Elite clash"],
    ["Meta", "Poet", "Elite clash"],
    ["Syco", "Militant", "Unspecified", "1v1", "Radio audio"],
  ]),
  edition("Classic", "Prizefighter 2017", "2017", "LJDubz' Lost Grime Media YouTube archive", [
    ["Quaid", "Sinister", "Clash"],
  ]),
  edition("Classic", "DVD collection", "", "DVD / some YouTube", [
    ["Kannan", "Izzie Gibbz", "DVD clash"],
    ["Chucky", "Flawzz", "DVD clash", "1v1", "YouTube video / DVD"],
    ["Grimsta", "Brownz", "DVD clash"],
    ["Iamone", "Trapz", "DVD clash"],
    ["Jay3", "Hoopa", "DVD clash"],
    ["Ace / Dre / Swifty / BDot U", "LZ / GDot / Nitro Clack / TDott", "Rumble", "Multi-MC", "DVD"],
  ]),
  edition("Ozone", "Season 1", "2024", "Original video or playlist", [
    ["Cash", "FlowzZ", "Opening round"],
    ["Deanoh", "Ricko", "Opening round"],
    ["RGG Tech", "Trickyy", "Opening round"],
    ["Swiftzz", "Big Smokez", "Opening round"],
    ["Cash", "Trickyy", "Semi-final"],
    ["Deanoh", "Swiftzz", "Semi-final"],
    ["Deanoh", "Trickyy", "Final"],
    ["Deanoh / Trickyy", "Big Smokez / RGG Tech", "Rumble", "Multi-MC"],
  ]),
  edition("Ozone", "Season 2", "2024", "Original video or playlist", [
    ["Blxtz", "7wxve", "Opening round"],
    ["Grhymz", "Shelton", "Opening round"],
    ["ZK", "Big Smokez", "Opening round"],
    ["Stretch DCM", "Pipez", "Opening round"],
    ["Stretch DCM", "ZK", "Semi-final"],
    ["Shelton", "7wxve", "Semi-final"],
    ["Stretch DCM", "7wxve", "Final"],
    ["ZK / 7wxve / Big Smokez", "Stretch DCM / Grhymz", "Rumble", "Multi-MC"],
  ]),
  edition("Ozone", "Season 3", "2024", "YouTube video", [
    ["Rygwan", "Afrodon", "Opening round"],
    ["Relapse", "Jdot", "Opening round"],
    ["Jlmz", "Dez", "Opening round", "1v1", "S40TV / BSR Live stream"],
    ["Jlmz", "Rygwan", "Semi-final"],
    ["Relapse", "Trickyy", "Semi-final"],
    ["Trickyy", "Jlmz", "Final", "1v1", "DJ Big Mikee live stream"],
    ["Relapse / Afrodon", "Trickyy / Jlmz", "Rumble", "Multi-MC"],
  ]),
  edition("Ozone", "Season 4", "2025", "Original video or playlist", [
    ["Korrupt Citizen", "7wxve", "Opening round"],
    ["Arkay", "Zflop", "Opening round"],
    ["Jynx", "Ricko", "Opening round"],
    ["TheRealRP", "Ritchie Rich", "Opening round"],
    ["Arkay", "7wxve", "Semi-final"],
    ["TheRealRP", "Arkay", "Final"],
    ["Arkay / TheRealRP / 7wxve", "Jynx / Korrupt", "Rumble", "Multi-MC"],
  ]),
  edition("Ozone", "Season 5 (DJ Edition)", "2025", "DJ Big Mikee / BSR Live stream", [
    ["Wisa", "Lukie Genna", "Opening round"],
    ["Blakey Boy", "Yuri Stevens", "Opening round"],
    ["Writz", "DJ Hadz", "Opening round"],
    ["H:Breaks", "DJ Hump", "Opening round"],
    ["Wisa", "Blakey Boy", "Semi-final"],
    ["DJ Hadz", "H:Breaks", "Semi-final"],
    ["Blakey Boy", "H:Breaks", "Final"],
    ["Blakey Boy / H:Breaks / Wisa / Lukie Genna", "Yuri Stevens / Writz / DJ Hadz / DJ Hump", "8-DJ Rumble", "Multi-MC"],
  ]),
  edition("Ozone", "Season 6", "2025–26", "Official playlist", [
    ["AJ.L", "Myrikal", "Opening round"],
    ["Flowen", "Kaizen", "Opening round"],
    ["7wxve", "JMC", "Opening round"],
    ["Akzzey", "LC", "Opening round"],
    ["Flowen", "Akzzey", "Semi-final"],
    ["7wxve", "AJ.L", "Semi-final"],
    ["7wxve", "Flowen", "Final"],
    ["Kaizen / Akzzey", "7wxve / Flowen", "Rumble", "Multi-MC"],
  ]),
  edition("Ozone", "Grudge Matches & Specials", "2024–25", "Ozone Media / DJ Big Mikee", [
    ["Big Smokez", "Grhymz", "Grudge match", "1v1", "DJ Big Mikee live stream"],
    ["T5", "Formi", "Grudge match", "1v1", "DJ Big Mikee live stream"],
    ["Flowen", "7wxve", "Warzone", "1v1", "Ozone Media YouTube"],
  ]),
];

export const prizefighterBattleRedirects: Record<string, string> = {
  ...Object.fromEntries(prizefighterEditions.flatMap((edition) => edition.battles.map((battle) => [
    getLegacyPrizefighterBattleSlug(edition, battle), getPrizefighterBattleSlug(edition, battle),
  ]))),
  "ozone-season-2-2024-origin-vs-haughton-opening-round": "origin-vs-haughton",
  "ozone-season-4-2025-arkay-vs-7wxve-round-unverified": "arkay-vs-7wxve",
  "ozone-season-4-2025-therealrp-vs-ritchie-rich-round-unverified": "therealrp-vs-ritchie-rich",
  "firedon-vs-psolja": "firedon-vs-jay3",
};

export const prizefighterBattles = prizefighterEditions.flatMap((edition) =>
  edition.battles.map((battle) => {
    const slug = getPrizefighterBattleSlug(edition, battle);
    const clashRecord = prizefighterClashData[getLegacyPrizefighterBattleSlug(edition, battle)]
      ?? prizefighterClashData[slug]
      ?? {};
    return {
      ...battle,
      era: edition.era,
      edition: edition.edition,
      year: edition.year,
      slug,
      ...clashRecord,
    };
  }),
);
