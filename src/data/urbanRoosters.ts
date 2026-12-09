import { urbanRoostersClashData, type UrbanRoostersClashRecord } from "./urbanRoostersClashData";

export const urbanRoostersPath = "/urban-roosters-uk";
export const urbanRoostersName = "Urban Roosters UK";
export const urbanRoostersSource = "https://rapverdict.com/league/ehWWvVWE0kgjzyUMj5jt/urban-roosters-uk";

const entries: Array<[string, string[], string[], string, number?, string?, string?]> = [
  ["wg4TfMaiDZQ",["Afrodon","T Conz","Mello"],["Genes1s","Red Wolf","Professor 'Hulk' Banner"],"2026-11-13",210307],
  ["lFcxE4pkWEk",["Red Wolf"],["T Conz"],"2026-11-04",178307],
  ["4bRoZCdgtgg",["Genes1s"],["Afrodon"],"2026-11-10",104464],
  ["bVcO3tpV-GQ",["Mello"],["Professor 'Hulk' Banner"],"2026-11-07",3109],
  ["XXT7zsPE7-s",["Mello"],["OT"],"2026-03-11",2015],
  ["Qc_K20vXUe8",["DineroX20"],["Danny Jaqq"],"2026-01-02",945],
  ["sVLWwVgjFqA",["Eklipse"],["Tenant"],"2025-12-10",881],
  ["AKsAQ0TmYdE",["Priincess Kemz"],["A.J.L."],"2026-03-25",597],
  ["PgcNyrkUQXo",["T Conz"],["A Petrelli"],"2026-02-11",571],
  ["4spwzk_uF70",["Professor 'Hulk' Banner"],["DoeJoe"],"2026-02-25",500],
  ["2DfG_0vz64I",["Genes1s"],["Dozen The Wav"],"2026-04-08",323],
  ["tjwYl2xcICQ",["Tenant"],["A Petrelli"],"2026-12-05",224],
  ["afrodon-vs-dinerox20",["Afrodon"],["DineroX20"],"2026-06-16",24,"https://song.link/afrodonvsdinerox20","uWAyKo3mVW0"],
];

export interface UrbanRoostersBattle extends Partial<UrbanRoostersClashRecord> {
  id: string;
  sides: [string[], string[]];
  title: string;
  releaseDate: string;
  views?: number;
  audioUrl?: string;
  videoId?: string;
  videoUrl?: string;
  href: string;
}

export const urbanRoostersBattles: UrbanRoostersBattle[] = entries.map(
  ([id, left, right, releaseDate, views, audioUrl, explicitVideoId]) => {
    const clashRecord = urbanRoostersClashData[id] ?? {};
    const resolvedVideoId = explicitVideoId ?? (audioUrl ? undefined : id);
    return {
      id,
      sides: [left, right] as [string[], string[]],
      title: [left, right].map((side) => side.join(" & ")).join(" vs "),
      releaseDate,
      views,
      audioUrl,
      videoId: resolvedVideoId,
      videoUrl: resolvedVideoId ? "https://www.youtube.com/watch?v=" + resolvedVideoId : undefined,
      href: urbanRoostersPath + "/" + id,
      ...clashRecord,
    };
  },
);
