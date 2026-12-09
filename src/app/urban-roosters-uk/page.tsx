import { Fragment } from "react";
import { getArchiveMcHref, getArchiveMcId } from "../../data/archiveMcProfiles";
import { formatBattleDate } from "../../data/battleDates";
import { formatViewCount } from "../../data/viewCounts";
import { urbanRoostersBattles, urbanRoostersName, type UrbanRoostersBattle } from "../../data/urbanRoosters";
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
  LeagueArchiveLayout,
  LeagueEventSection,
  LeagueHeader,
} from "../../components/league";

export const metadata = {
  title: "Urban Roosters UK Rap Battles",
  description: "Explore Urban Roosters UK freestyle battles, Road to FMS showcases, Battle Series episodes, judge scorecards and MC battle histories.",
  alternates: { canonical: "https://www.lordofthearchives.co.uk/urban-roosters-uk" },
};

const getBattleSection = (battle: UrbanRoostersBattle): string => {
  if (battle.series === "FMS Draft") return "FMS Draft";
  if (battle.audioUrl && !battle.videoId) return "Audio Releases";
  if (
    battle.series?.startsWith("Road to FMS") ||
    battle.id === "wg4TfMaiDZQ" ||
    (battle.releaseDate && battle.releaseDate >= "2026-11-01")
  ) {
    return "Road to FMS · Live Showcase";
  }
  return "Battle Series · Season 1";
};

const sectionRank: Record<string, number> = {
  "Road to FMS · Live Showcase": 1,
  "Battle Series · Season 1": 2,
  "FMS Draft": 3,
  "Audio Releases": 4,
};

const battles = [...urbanRoostersBattles].sort((a, b) => {
  const rankDiff = (sectionRank[getBattleSection(a)] ?? 99) - (sectionRank[getBattleSection(b)] ?? 99);
  if (rankDiff !== 0) return rankDiff;
  if (a.releaseDate && b.releaseDate && a.releaseDate !== b.releaseDate) {
    return b.releaseDate.localeCompare(a.releaseDate);
  }
  if (a.releaseDate && !b.releaseDate) return -1;
  if (!a.releaseDate && b.releaseDate) return 1;
  return a.title.localeCompare(b.title);
});

const artistCount = new Set(battles.flatMap((battle) => battle.sides.flat())).size;

const getEpisodeLabel = (battle: UrbanRoostersBattle, sectionIndex: number): string => {
  if (battle.id === "wg4TfMaiDZQ") return "3v3";
  if (battle.series === "FMS Draft") return `DFx${String(sectionIndex).padStart(2, "0")}`;
  if (battle.audioUrl && !battle.videoId) return `AUx${String(sectionIndex).padStart(2, "0")}`;
  if (getBattleSection(battle) === "Road to FMS · Live Showcase") {
    return `FMSx${String(sectionIndex).padStart(2, "0")}`;
  }
  return `1x${String(sectionIndex).padStart(2, "0")}`;
};

export default function UrbanRoostersPage() {
  return (
    <LeagueArchiveLayout>
      <LeagueHeader
        logoSrc="/assets/leagues/urban-roosters-uk-logo.jpg"
        logoWidth={240}
        logoHeight={240}
        logoClassName="h-40 w-40 shrink-0 rounded-2xl object-cover md:h-48 md:w-48"
        title={
          <>
            Urban Roosters <span className="text-brand">UK</span>
          </>
        }
        description={
          <>
            Urban Roosters UK brings the international Freestyle Master Series (FMS) battle format to British grime and freestyle rap. Across its studio Battle Series episodes—judged by Shotty Horroh, Scorcher, and Lioness across Attack Mode, Object Round, and Beat Mode—and its live Road to FMS showcases hosted by NoLay and Bluey Bluetooth, this archive catalogues {battles.length} clashes featuring {artistCount} UK MCs.
          </>
        }
      />

      <LeagueEventSection
        title={`${urbanRoostersName} Archive`}
        subtitle="Road to FMS live showcases, three-round Battle Series episodes, and catalogue audio releases."
      >
        <BattleArchiveTable>
          {battles.map((battle, index) => {
            const battleSection = getBattleSection(battle);
            const previousSection = index > 0 ? getBattleSection(battles[index - 1]) : undefined;
            const sectionBattles = battles.filter(
              (item) => getBattleSection(item) === battleSection && item.id !== "wg4TfMaiDZQ",
            );
            const posInSection = sectionBattles.findIndex((item) => item.id === battle.id);
            const episodeNumber = posInSection >= 0 ? sectionBattles.length - posInSection : 0;
            const episodeLabel = getEpisodeLabel(battle, episodeNumber);

            const archived = Boolean(battle.clashSummary?.trim());
            const winnerNormalized =
              battle.winner && battle.winner !== "unknown" && battle.winner.toLowerCase() !== "draw"
                ? battle.winner.toLowerCase()
                : null;

            return (
              <Fragment key={battle.id}>
                {battleSection !== previousSection && (
                  <EventSectionHeader label={battleSection} />
                )}
                <BattleArchiveRow href={battle.href} animatedIndex={index}>
                  <BattleEpisodeCell
                    label={episodeLabel}
                    href={battle.href}
                    ariaLabel={`Episode ${episodeLabel} details`}
                  />
                  <BattleMatchupCell>
                    <BattleSides
                      uppercase
                      sides={battle.sides.map((side) => {
                        const sideLabel = side.join(" & ");
                        const sideWon = Boolean(
                          winnerNormalized &&
                            (sideLabel.toLowerCase() === winnerNormalized ||
                              (side.length === 1 &&
                                getArchiveMcId(side[0]) === getArchiveMcId(battle.winner!))),
                        );

                        return {
                          isWinner: sideWon,
                          participants: side.map((name) => ({
                            name,
                            href: getArchiveMcHref(name),
                          })),
                        };
                      })}
                      battleHref={battle.href}
                      vsAriaLabel={`Open ${battle.title}`}
                    />
                  </BattleMatchupCell>
                  <BattleDateCell
                    label={battle.releaseDate ? formatBattleDate(battle.releaseDate) : "TBD"}
                    dateTime={battle.releaseDate || undefined}
                    title="YouTube release date"
                  />
                  <BattleViewsCell label={formatViewCount(battle.views, "\u2014")} />
                  <BattleStatusCell status={archived ? "Archived" : "Catalogued"} />
                </BattleArchiveRow>
              </Fragment>
            );
          })}
        </BattleArchiveTable>
      </LeagueEventSection>
    </LeagueArchiveLayout>
  );
}
