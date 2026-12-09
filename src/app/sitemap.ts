import type { MetadataRoute } from "next";
import { urbanRoostersBattles, urbanRoostersPath } from "../data/urbanRoosters";
import { getBattleHref, pengameBattles } from "../data/pengameBattles";
import { gzoneBattles } from "../data/gzone";
import { lordOfTheMicsBattles } from "../data/lordOfTheMics";
import { hasIndexableMcProfile } from "../data/mcs";
import { hasBattlePage, hasCompletedBattleAnalysis } from "../data/battleTypes";
import { getTalkIsCheapBattleSlug, getTalkIsCheapClashData, talkIsCheapSeries } from "../data/talkIsCheap";
import { prizefighterBattles } from "../data/prizefighter";
import { allProfileMcs, archiveMcBattles } from "../data/archiveMcProfiles";
import { dontFlopBattles } from "../data/dontFlop";

const SITE_URL = "https://www.lordofthearchives.co.uk";
const LAST_REFRESH_DATE = new Date("2026-12-09");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();

  const getLastModified = (date?: string | null): Date | undefined => {
    if (!date) return undefined;
    const cleanDate = date.endsWith("-01-01") ? `${date.slice(0, 4)}-06-01` : date;
    const parsedDate = new Date(cleanDate);
    if (Number.isNaN(parsedDate.getTime()) || parsedDate > currentDate) {
      return undefined;
    }
    return parsedDate;
  };

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/pengame`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/league`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/gzone`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/gzone/league`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}${urbanRoostersPath}`, lastModified: LAST_REFRESH_DATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/dont-flop`, lastModified: new Date("2026-11-16"), changeFrequency: "weekly", priority: 0.9 },
    ...dontFlopBattles.map((b) => ({
      url: `${SITE_URL}/dont-flop/${b.slug}`,
      lastModified: getLastModified(b.date) ?? new Date("2026-11-16"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/lord-of-the-mics`, lastModified: LAST_REFRESH_DATE, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/talk-is-cheap`, lastModified: new Date("2026-10-25"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/prizefighter`, lastModified: LAST_REFRESH_DATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/prizefighter/league`, lastModified: LAST_REFRESH_DATE, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/clash-money`, lastModified: new Date("2026-11-02"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/king-of-the-ronalds`, lastModified: new Date("2026-11-02"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/lota-league`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/peoples-vote`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/mcs`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/hosts-judges`, lastModified: new Date("2026-08-20"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/life-of-pen`, lastModified: new Date("2026-11-06"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/news`, lastModified: LAST_REFRESH_DATE, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/news/top-10-most-viewed-uk-rap-battles`, lastModified: new Date("2026-11-02"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/news/history-of-king-of-the-ronalds`, lastModified: new Date("2026-11-02"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/news/prizefighter-tournament-format-breakdown`, lastModified: LAST_REFRESH_DATE, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/news/did-pengame-fall-off`, lastModified: new Date("2026-08-21"), changeFrequency: "monthly", priority: 0.8 },
    ...["about", "methodology", "sources", "corrections", "contact", "privacy", "terms"].map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: new Date("2026-06-16"),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  const battlePages: MetadataRoute.Sitemap = [...pengameBattles, ...gzoneBattles]
    .filter((battle) => hasBattlePage(battle) && hasCompletedBattleAnalysis(battle))
    .map((battle) => ({
      url: `${SITE_URL}${getBattleHref(battle)}`,
      lastModified: getLastModified(battle.date) ?? LAST_REFRESH_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const archiveBattlePages: MetadataRoute.Sitemap = [
    ...urbanRoostersBattles.filter((battle) => Boolean(battle.clashSummary?.trim())).map((battle) => ({
      path: battle.href,
      date: battle.releaseDate,
    })),
    ...lordOfTheMicsBattles.filter((battle) => Boolean(battle.clashSummary?.trim())).map((battle) => ({
      path: `/lord-of-the-mics/${battle.slug}`,
      date: battle.date,
    })),
    ...talkIsCheapSeries.flatMap((series) =>
      series.battles
        .filter(([mc1, mc2, videoId]) => Boolean(videoId && getTalkIsCheapClashData(getTalkIsCheapBattleSlug(mc1, mc2))?.clashSummary?.trim()))
        .map(([mc1, mc2]) => {
          const slug = getTalkIsCheapBattleSlug(mc1, mc2);
          return { path: `/talk-is-cheap/${slug}`, date: series.date };
        }),
    ),
    ...prizefighterBattles.filter((battle) => Boolean(battle.clashSummary?.trim())).map((battle) => ({
      path: `/prizefighter/${battle.slug}`,
      date: battle.releaseDate,
    })),
  ].map(({ path, date }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: getLastModified(date) ?? LAST_REFRESH_DATE,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const mcPages: MetadataRoute.Sitemap = allProfileMcs.filter(hasIndexableMcProfile).map((mc) => {
    const coreDates = [...pengameBattles, ...gzoneBattles]
      .filter((b) => b.mc1 === mc.id || b.mc2 === mc.id || b.mc3 === mc.id || b.mc4 === mc.id)
      .map((b) => b.date)
      .filter(Boolean);
    const catalogueDates = archiveMcBattles
      .filter((b) => b.participants.includes(mc.id))
      .map((b) => b.date)
      .filter(Boolean);
    const latestDate = [...coreDates, ...catalogueDates].sort((a, b) => (b || "").localeCompare(a || ""))[0];

    return {
      url: `${SITE_URL}/mc/${mc.slug}`,
      lastModified: getLastModified(latestDate) ?? LAST_REFRESH_DATE,
      changeFrequency: "weekly",
      priority: 0.7,
    };
  });

  return [...new Map(
    [...staticPages, ...battlePages, ...archiveBattlePages, ...mcPages].map((entry) => [entry.url, entry]),
  ).values()];
}
