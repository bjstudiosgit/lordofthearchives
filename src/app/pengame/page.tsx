"use client";
import React from "react";
import Link from "next/link";
import {
  getBattleRouteHref,
  hasBattleArchiveData,
  pengameBattles,
  getRepeatClashNumber,
} from "../../data/pengameBattles";
import { hasBattlePage, type Battle } from "../../data/battleTypes";
import { pengameMcs } from "../../data/mcs";
import { formatBattleDate, parseBattleDate } from "../../data/battleDates";
import { formatViewCount } from "../../data/viewCounts";
import {
  BattleArchiveRow,
  BattleArchiveTable,
  BattleDateCell,
  BattleEpisodeCell,
  BattleMatchupCell,
  BattleSides,
  BattleStatusCell,
  BattleViewsCell,
  EventSectionHeader,
  LEAGUE_INLINE_LINK_CLASS,
  LeagueArchiveLayout,
  LeagueEventSection,
  LeagueHeader,
  type BattleSide,
} from "../../components/league";

const seasonDisplayOrder: Record<string, number> = {
  "Champions League": 11,
  "2026": 10.5,
  Academy: 10,
  "2025 Christmas": 9.5,
  "Cold War": 9,
  "2025": 8,
  "5": 7,
  "2023": 6,
  "4": 5,
  "3.5": 4,
  "3": 3,
  "2": 2,
  "1": 1,
};

const getSeasonRank = (season: string): number => {
  if (season in seasonDisplayOrder) return seasonDisplayOrder[season];

  const numericSeason = Number(season);
  return Number.isFinite(numericSeason) ? numericSeason : -1;
};

const getSeasonTitle = (season: string): string => {
  if (season === "3.5") return "2023 Christmas Battles";
  if (season === "2023") return "2023 Tournament";
  if (season === "5") return "Season 5 (2024/25 Battles)";
  if (season === "Champions League") return "PenGame Champions League 2026";
  if (season === "2026") return "2026 Battles";
  if (season === "2025 Christmas") return "2025 Christmas Battles";
  if (season === "2025") return "2025 Battles";
  if (season === "Cold War") return "PenGame Cold War";
  if (season === "Academy") return "PenGame Academy";

  return `Season ${season}`;
};

const getEpisodeNumber = (battle: Battle): number | undefined => {
  if (battle.seasonOrder !== undefined) return battle.seasonOrder;

  const episodeMatch = battle.customEp?.match(/(\d+)(?!.*\d)/);
  return episodeMatch ? Number(episodeMatch[1]) : undefined;
};

const sortBattlesById = (a: Battle, b: Battle): number => {
  const episodeA = getEpisodeNumber(a);
  const episodeB = getEpisodeNumber(b);

  if (episodeA !== undefined && episodeB !== undefined && episodeA !== episodeB) {
    return episodeA - episodeB;
  }
  if (episodeA !== undefined && episodeB === undefined) return -1;
  if (episodeA === undefined && episodeB !== undefined) return 1;

  const dateA = parseBattleDate(a.date);
  const dateB = parseBattleDate(b.date);

  if (dateA !== null && dateB !== null && dateA !== dateB) return dateA - dateB;
  if (dateA !== null && dateB === null) return -1;
  if (dateA === null && dateB !== null) return 1;

  return a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
};

const season2025EpisodeOverrides: Record<string, number> = {
  "pg-s05-2024-04-02-whoisorion-vs-kandi": 2,
  "pg-s06-2025-03-24-grams-vs-missink": 3,
  "pg-s06-2025-03-28-kandi-vs-bonnie-godiva": 4,
  "pg-s2025-zen-vs-f-don": 6,
  "pg-s2025-anbu-sensei-vs-dan-dannah": 7,
  "pg-s06-2025-03-31-tapped24-vs-jmuni": 8,
  "pg-s06-2025-03-24-drizzgb-vs-sevz": 9,
  "pg-s06-2025-04-05-f-don-vs-kime": 10,
  "pg-s05-2025-05-05-domi-dusk-vs-rasiah": 11,
  "pg-s05-2025-10-27-zen-vs-dan-dannah": 12,
  "pg-s05-2025-06-02-tapped24-vs-domi-dusk": 13,
  "pg-s05-2025-11-24-kmarh-vs-aliaano": 15,
  "pg-s05-2025-12-24-trappy-vs-iiiberealz": 16,
  "pg-s05-2025-12-17-varntae-vs-anbu-sensei": 17,
  "pg-s2025-jm-vs-a-petrelli": 18,
  "pg-s2025-kandi-vs-anbu-sensei": 19,
  "pg-s05-2025-11-12-kime-vs-sevz": 20,
};

const get2025EpisodeNumber = (battle: Battle): number | undefined => {
  const override = season2025EpisodeOverrides[battle.id];
  if (override) return override;

  const explicitEpisode = battle.customEp?.match(/^25x(\d+)$/i);
  if (explicitEpisode) return Number(explicitEpisode[1]);

  return battle.seasonOrder;
};

const sort2025Battles = (a: Battle, b: Battle): number => {
  const episodeA = get2025EpisodeNumber(a) ?? Number.MAX_SAFE_INTEGER;
  const episodeB = get2025EpisodeNumber(b) ?? Number.MAX_SAFE_INTEGER;

  return episodeA - episodeB || a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: "base" });
};

const sortTournamentBattles = (a: Battle, b: Battle): number => {
  const episodeA = Number(a.customEp?.replace(/\D/g, "")) || Number.MAX_SAFE_INTEGER;
  const episodeB = Number(b.customEp?.replace(/\D/g, "")) || Number.MAX_SAFE_INTEGER;

  return episodeA - episodeB;
};

const coldWarSectionOrder = ["A", "B", "C", "D", "Quarter Finals", "Semi Finals", "Finals"];

const sortColdWarBattles = (a: Battle, b: Battle): number => {
  const sectionA = a.group || a.stage || "";
  const sectionB = b.group || b.stage || "";
  const sectionDifference = coldWarSectionOrder.indexOf(sectionA) - coldWarSectionOrder.indexOf(sectionB);

  return sectionDifference || sortTournamentBattles(a, b);
};

const season5RegionalSubGroups = new Set([
  "North Battles",
  "Wrexham Battles",
  "Manchester Battles",
  "South vs North 2",
]);

const season5SectionOrder = [
  "Box Park 2v2 Tournament",
  "Regional Battles",
  "Dungeon Battles",
  "October Specials",
  "Box Park 1v1 Battles",
  "North vs South Christmas Battles",
  "2025 Chicken Shop Battles",
];

const getSeason5Section = (battle: Battle): string => {
  if (battle.subGroup === "2v2 Tournament") return "Box Park 2v2 Tournament";
  if (battle.subGroup && season5RegionalSubGroups.has(battle.subGroup)) return "Regional Battles";

  return battle.subGroup || "Other Battles";
};

const getDateValue = (date: string | undefined): number => {
  if (!date) return Number.MAX_SAFE_INTEGER;
  return parseBattleDate(date) ?? Number.MAX_SAFE_INTEGER;
};

const getCustomLabelNumber = (battle: Battle): number => {
  const labelNumber = battle.customEp?.match(/(\d+)$/);
  return labelNumber ? Number(labelNumber[1]) : Number.MAX_SAFE_INTEGER;
};

const getRepeatClashLabel = (battle: Battle): string | undefined => {
  const clashNumber = getRepeatClashNumber(battle);
  return clashNumber ? `#${clashNumber}` : undefined;
};

const dedupeBattles = (battles: Battle[]): Battle[] => {
  const seen = new Set<string>();
  return battles.filter((battle) => {
    if (seen.has(battle.id)) return false;
    seen.add(battle.id);
    return true;
  });
};

const sortSeason5Battles = (a: Battle, b: Battle): number => {
  const sectionA = getSeason5Section(a);
  const sectionB = getSeason5Section(b);
  const sectionRankA = season5SectionOrder.indexOf(sectionA);
  const sectionRankB = season5SectionOrder.indexOf(sectionB);

  if (sectionRankA !== sectionRankB) {
    return (sectionRankA < 0 ? Number.MAX_SAFE_INTEGER : sectionRankA) -
      (sectionRankB < 0 ? Number.MAX_SAFE_INTEGER : sectionRankB);
  }

  if (sectionA === "Box Park 2v2 Tournament") {
    return sortTournamentBattles(a, b);
  }

  if (
    sectionA === "Box Park 1v1 Battles" ||
    sectionA === "North vs South Christmas Battles" ||
    sectionA === "2025 Chicken Shop Battles"
  ) {
    return getCustomLabelNumber(a) - getCustomLabelNumber(b) ||
      getDateValue(a.date) - getDateValue(b.date) ||
      a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: "base" });
  }

  return getDateValue(a.date) - getDateValue(b.date) ||
    sortTournamentBattles(a, b) ||
    a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: "base" });
};

const season5EpisodeLabels: Record<string, string> = {
  "kandi-vs-prynlee": "5x05",
  "iiiberealz-vs-ess2mad": "5x07",
  "jm-vs-fendry": "5x08",
  "grams-vs-whoisorion": "5x09",
  "passive-vs-hunce": "5x10",
  "anbu-sensei-vs-deeno": "5x22",
  "dan-dannah-vs-iiiberealz": "5x29",
  "missink-vs-cucha": "5x50",
  "ess2mad-vs-deeno": "1v1x2",
  "hunce-vs-anbu-sensei": "1v1x3",
  "deeno-vs-jm": "NvSx2",
  "passive-vs-zen": "NvSx1",
  "domi-dusk-vs-fendry": "NvSx3",
  "jaycee-vs-kime": "NvSx5",
  "iiiberealz-vs-rasiah": "NvSx4",
  "che3kz-vs-cucha": "Shopx1",
  "missink-vs-prynlee": "Shopx2",
  "2mwad-vs-skamz": "Shopx3",
  "anbu-sensei-vs-smil3z": "Shopx4",
  "marcel-vs-kandi": "Shopx5",
  "domi-dusk-vs-hunce": "Shopx6",
};

const getFallbackEpisodeLabel = (season: string, index: number): string => {
  if (season === "3.5") return `XMASx${String(index + 1).padStart(2, "0")}`;
  if (season === "2023") return `T23x${String(index + 1).padStart(2, "0")}`;
  if (season === "5") return `S5x${String(index + 1).padStart(2, "0")}`;
  if (season === "Cold War") return `S6x${String(index + 1).padStart(2, "0")}`;
  if (season === "Academy") return `ACADx${String(index + 1).padStart(2, "0")}`;

  return `${season}x${String(index + 1).padStart(2, "0")}`;
};

export default function PengamePage() {
  const formatBattleViews = (viewStr: string | number | null | undefined): string => {
    return formatViewCount(viewStr);
  };

  const archivedBattleCount = pengameBattles.filter(hasBattleArchiveData).length;
  const seasons = pengameBattles.reduce((acc, battle) => {
    const seasonKey = String(battle.season);
    if (!acc[seasonKey]) acc[seasonKey] = [];
    acc[seasonKey].push(battle);
    return acc;
  }, {} as Record<string, Battle[]>);
  const orderedSeasons = Object.entries(seasons)
    .map(([season, seasonBattles]) => [
      season,
      dedupeBattles([...seasonBattles]).sort(
        season === "2023"
          ? sortTournamentBattles
          : season === "Cold War"
            ? sortColdWarBattles
          : season === "5"
            ? sortSeason5Battles
            : season === "2025"
              ? sort2025Battles
            : sortBattlesById,
      ),
    ] as const)
    .sort(([seasonA], [seasonB]) => getSeasonRank(seasonB) - getSeasonRank(seasonA));

  const renderSeasonSubtitle = (season: string) => {
    if (season === "1") {
      return "The debut season featuring: F-DON, AYMUNI, ASHLEY TRAGIC, F.T, SHORTY WOA, SAIDU, BIGGA & DAN DANNAH";
    }
    if (season === "Cold War") {
      return "PenGame Cold War featured the return of KANDI, RA'SIAH, PASSIVE, SKAMZ, GRAMS, MISSINK, TAPPED24, DRIZZGB, SEVZ, F-DON & K.I.M.E and introduced BONNIE GODIVA & JMUNI";
    }
    if (season === "2") {
      return "Season 2 featured all new artists: KMARH, KURLY, FRIZZ PRICE, REN DMC, LIL SHAKZ, POCAA, CHEEZEE & EL BANDZO";
    }
    if (season === "3") {
      return "Season 3 featured: AMITY, DBC, SKAMZ, JUNIE, ICUREDAMSTERDAM, ANIMAL, MESSIE, BMF ALZ & returning legends";
    }
    if (season === "4") {
      return "Season 4 opened with SKAMZ vs DAN DANNAH and featured: WHOISORION, DHANI, SEVZ, GRAMS, BLACK T, RENAYA, DRIZZGB, A PETRELLI, SMIL3Z, PRYNLEE, ALIAANO, JC, KANDI & iiiBEREALZ";
    }
    if (season === "3.5") {
      return "Special Christmas 2023 battles featuring: DRIZZGB, KANDI, SEVZ, TWENTY8, GRAMS, STORM, F.T & BLAZN";
    }
    if (season === "2023") {
      return "The 2023 Tournament featuring Groups A-D, Quarter Finals, the 2v2 special, Semi Finals and the Grand Final.";
    }
    if (season === "5") {
      return (
        <div className="space-y-4 mt-2">
          <p className="text-zinc-400 text-sm leading-relaxed">
            Season 5 had the return of KANDI, PRYNLEE, iiiBEREALZ, GRAMS, WHOISORION, DEENO, DAN DANNAH, DRIZZGB, STORM, SMIL3Z, SEVZ &amp; SKAMZ
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed">
            and the introduction of: ESS2MAD, JM, FENDRY, MISSINK, CUCHA, PASSIVE, HUNCE, ANBU SENSEI, DOMI DUSK, JAYCEE, TRAPPY, AD, CHE3KZ, PREMEBOI J, ZEN, CAVEMAN, RAHIKA, RICKO, KARMA10TNF, MR.BENZ, MARCEL, PENNO, MILLZ, FOZ, RA&apos;SIAH, 220, K.I.M.E, 2MWAD, MELLO, TAPPED24 &amp; CHAR.B
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed">
            also introduced was PENGAME NORTH which brought in many artists from the North of England.
          </p>
        </div>
      );
    }
    return undefined;
  };

  return (
    <LeagueArchiveLayout>
      <LeagueHeader
        logoSrc="/assets/leagues/pengame-logo.png"
        title={
          <>
            PenGame <span className="text-brand">Rap Battles</span>
          </>
        }
        description={
          <>
            PenGame grew out of Margs&apos;s 2017 rap challenge, inviting MCs to record over his beat before evolving into the UK&apos;s flagship filmed battle rap platform. In a{" "}
            <a
              href="https://www.lovehackney.uk/people/margs"
              target="_blank"
              rel="noopener noreferrer"
              className={LEAGUE_INLINE_LINK_CLASS}
            >
              Love Hackney interview
            </a>
            , Margs spoke about turning his 2006 prison experience into a mission to create creative opportunities for young artists. Spanning from the 2020 debut season through the 2023 Tournament, PenGame North, Academy, Cold War, 2026 Dungeon and Pretty Boy Ugly World clashes, and the full 2026 Champions League run from Boxpark to Ministry of Sound, this archive indexes {pengameBattles.length} clashes — including {archivedBattleCount} fully archived battles with round-by-round breakdowns, verified bars, and official results. Browse every season below, or visit the{" "}
            <Link href="/league" className={LEAGUE_INLINE_LINK_CLASS}>
              PenGame League Table
            </Link>{" "}
            for records and standings.
          </>
        }
      />

      {orderedSeasons.map(([season, seasonBattles]) => (
        <LeagueEventSection
          key={season}
          id={`season-${season.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          title={getSeasonTitle(season)}
          subtitle={renderSeasonSubtitle(season)}
        >
          <BattleArchiveTable>
            {seasonBattles.map((battle, index) => {
              const mc1 = pengameMcs.find((m) => m.id === battle.mc1);
              const mc2 = pengameMcs.find((m) => m.id === battle.mc2);
              const mc3 = battle.mc3 ? pengameMcs.find((m) => m.id === battle.mc3) : undefined;
              const mc4 = battle.mc4 ? pengameMcs.find((m) => m.id === battle.mc4) : undefined;
              const repeatClashLabel = !battle.mc3 ? getRepeatClashLabel(battle) : undefined;
              const battleSection = season === "2023"
                ? battle.subGroup
                : season === "Champions League"
                  ? battle.subGroup
                : season === "Cold War"
                  ? battle.group ? `Group ${battle.group}` : battle.stage
                : season === "5"
                  ? getSeason5Section(battle)
                  : undefined;
              const previousBattleSection = index > 0
                ? season === "2023"
                  ? seasonBattles[index - 1].subGroup
                  : season === "Champions League"
                    ? seasonBattles[index - 1].subGroup
                  : season === "Cold War"
                    ? seasonBattles[index - 1].group
                      ? `Group ${seasonBattles[index - 1].group}`
                      : seasonBattles[index - 1].stage
                  : season === "5"
                    ? getSeason5Section(seasonBattles[index - 1])
                    : undefined
                : undefined;
              const sectionIndex = battleSection
                ? seasonBattles
                    .slice(0, index + 1)
                    .filter((item) => (
                      season === "5" ? getSeason5Section(item) : item.subGroup
                    ) === battleSection).length
                : 0;
              const episodeLabel = season === "5" && battleSection === "Box Park 2v2 Tournament"
                ? `2v2x${sectionIndex}`
                : season === "5" && battleSection === "Regional Battles"
                  ? `RBx${String(sectionIndex).padStart(2, "0")}`
                  : season === "5" && battleSection === "Dungeon Battles"
                    ? `DBx${String(sectionIndex).padStart(2, "0")}`
                  : season === "5" && season5EpisodeLabels[battle.slug]
                    ? season5EpisodeLabels[battle.slug]
                    : season === "2025"
                      ? `25x${String(index + 1).padStart(2, "0")}`
                    : battle.customEp || getFallbackEpisodeLabel(season, index);
              const analysisComplete = hasBattleArchiveData(battle);
              const pageAvailable = hasBattlePage(battle);
              const battleHref = pageAvailable ? getBattleRouteHref(battle) : undefined;
              const statusLabel = battle.membersOnly
                ? "Members only"
                : analysisComplete
                  ? "Archived"
                  : battle.statusNote === "Matchup unconfirmed"
                    ? "Unconfirmed"
                    : "Catalogued";

              const side1Participants = [
                {
                  name: mc1?.name || battle.mc1,
                  href: `/mc/${mc1?.slug}`,
                  isWinner: battle.winner === battle.mc1,
                },
                ...(battle.mc3
                  ? [
                      {
                        name: mc3?.name || battle.mc3,
                        href: `/mc/${mc3?.slug}`,
                        isWinner: battle.winner === battle.mc3 || battle.winner2 === battle.mc3,
                      },
                    ]
                  : []),
              ];
              const side2Participants = [
                {
                  name: mc2?.name || battle.mc2,
                  href: `/mc/${mc2?.slug}`,
                  isWinner: battle.mc3
                    ? battle.winner === battle.mc2 || battle.winner2 === battle.mc2
                    : battle.winner === battle.mc2,
                },
                ...(battle.mc4
                  ? [
                      {
                        name: mc4?.name || battle.mc4,
                        href: `/mc/${mc4?.slug}`,
                        isWinner: battle.winner === battle.mc4 || battle.winner2 === battle.mc4,
                      },
                    ]
                  : []),
              ];
              const sides: BattleSide[] = [
                { participants: side1Participants },
                { participants: side2Participants },
              ];

              const dateLabel =
                battle.statusNote === "Matchup unconfirmed"
                  ? "Unconfirmed"
                  : battle.isUnreleased
                    ? "In production"
                    : formatBattleDate(battle.date);

              return (
                <React.Fragment key={battle.id}>
                  {battleSection && battleSection !== previousBattleSection && (
                    <EventSectionHeader label={battleSection} />
                  )}
                  <BattleArchiveRow
                    href={battleHref ?? battle.videoUrl ?? undefined}
                    animatedIndex={index}
                    hoverClassName="pengame-battle-row"
                  >
                    <BattleEpisodeCell
                      label={episodeLabel}
                      href={battleHref}
                      ariaLabel={`Episode ${episodeLabel} details`}
                    />
                    <BattleMatchupCell>
                      <BattleSides
                        sides={sides}
                        battleHref={battleHref}
                        vsAriaLabel={`Read ${mc1?.name || battle.mc1} vs ${mc2?.name || battle.mc2} analysis`}
                        suffix={repeatClashLabel}
                      />
                    </BattleMatchupCell>
                    <BattleDateCell label={dateLabel} />
                    <BattleViewsCell label={formatBattleViews(battle.views)} />
                    <BattleStatusCell status={statusLabel} />
                  </BattleArchiveRow>
                </React.Fragment>
              );
            })}
          </BattleArchiveTable>
        </LeagueEventSection>
      ))}
    </LeagueArchiveLayout>
  );
}
