import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Calendar, Trophy } from "lucide-react";
import BattleRow from "../talk-is-cheap/BattleRow";
import { getArchiveMcHref, getArchiveMcId } from "../../data/archiveMcProfiles";
import { formatBattleDate } from "../../data/battleDates";
import { formatViewCount } from "../../data/viewCounts";
import { urbanRoostersBattles, urbanRoostersName, type UrbanRoostersBattle } from "../../data/urbanRoosters";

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
    <main className="min-h-screen bg-zinc-950 pt-32 pb-24 text-white selection:bg-brand selection:text-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
          <Image
            src="/assets/leagues/urban-roosters-uk-logo.jpg"
            alt=""
            width={240}
            height={240}
            priority
            aria-hidden="true"
            className="h-40 w-40 shrink-0 rounded-2xl object-cover md:h-48 md:w-48"
          />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-4xl uppercase italic leading-none text-white md:text-6xl">
              Urban Roosters <span className="text-brand">UK</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 md:text-lg">
              Urban Roosters UK brings the international Freestyle Master Series (FMS) battle format to British grime and freestyle rap. Across its studio Battle Series episodes—judged by Shotty Horroh, Scorcher, and Lioness across Attack Mode, Object Round, and Beat Mode—and its live Road to FMS showcases hosted by NoLay and Bluey Bluetooth, this archive catalogues {battles.length} clashes featuring {artistCount} UK MCs.
            </p>
          </div>
        </div>

        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-semibold text-zinc-200">
              {urbanRoostersName} Archive
            </h2>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
              Road to FMS live showcases, three-round Battle Series episodes, and catalogue audio releases.
            </p>
          </div>

          <div className="bg-zinc-900/20 rounded-3xl border border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-zinc-900/40">
                    <th className="px-2 py-3 md:px-6 md:py-5 text-[10px] md:text-xs font-semibold tracking-wide text-zinc-400">
                      Ep
                    </th>
                    <th className="px-2 py-3 md:px-6 md:py-5 text-[10px] md:text-xs font-semibold tracking-wide text-zinc-400">
                      Battle
                    </th>
                    <th className="hidden md:table-cell px-2 py-3 md:px-6 md:py-5 text-[10px] md:text-xs font-semibold tracking-wide text-zinc-400">
                      Date
                    </th>
                    <th className="hidden md:table-cell px-2 py-3 md:px-6 md:py-5 text-[10px] md:text-xs font-semibold tracking-wide text-zinc-400">
                      Views
                    </th>
                    <th className="px-2 py-3 md:px-6 md:py-5 text-[10px] md:text-xs font-semibold tracking-wide text-zinc-400 text-right md:text-left">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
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
                          <tr className="border-y border-white/10 bg-transparent">
                            <th
                              colSpan={5}
                              className="px-4 py-4 md:px-6 text-left text-xs md:text-sm font-semibold text-brand"
                            >
                              {battleSection}
                            </th>
                          </tr>
                        )}
                        <BattleRow href={battle.href} animatedIndex={index}>
                          <td className="whitespace-nowrap px-2 py-3 md:px-6 md:py-6">
                            <Link
                              href={battle.href}
                              className="font-mono text-brand text-[10px] md:text-sm hover:underline"
                              aria-label={`Episode ${episodeLabel} details`}
                            >
                              {episodeLabel}
                            </Link>
                          </td>
                          <td className="px-2 py-3 md:px-6 md:py-6">
                            <div className="block group-hover:translate-x-1 transition-transform">
                              <span className="text-sm md:text-lg font-semibold text-zinc-100 group-hover:text-brand transition-colors flex flex-wrap items-center gap-1.5 md:gap-3">
                                {battle.sides.map((side, sideIndex) => {
                                  const sideLabel = side.join(" & ");
                                  const sideWon = Boolean(
                                    winnerNormalized &&
                                      (sideLabel.toLowerCase() === winnerNormalized ||
                                        (side.length === 1 &&
                                          getArchiveMcId(side[0]) === getArchiveMcId(battle.winner!))),
                                  );

                                  return (
                                    <Fragment key={sideIndex}>
                                      {sideIndex > 0 && (
                                        <Link
                                          href={battle.href}
                                          aria-label={`Open ${battle.title}`}
                                          className="text-zinc-400 text-[10px] md:text-sm hover:text-brand transition-colors"
                                        >
                                          VS
                                        </Link>
                                      )}
                                      <span className="flex flex-wrap items-center gap-1 md:gap-2">
                                        {sideIndex === 0 && sideWon && (
                                          <Trophy
                                            size={14}
                                            className="text-brand md:w-[18px] md:h-[18px]"
                                            aria-hidden="true"
                                          />
                                        )}
                                        {side.map((name, position) => (
                                          <Fragment key={name}>
                                            {position > 0 && <span className="text-zinc-400">&amp;</span>}
                                            <Link
                                              href={getArchiveMcHref(name)}
                                              className="uppercase hover:text-brand hover:underline underline-offset-4 transition-colors"
                                            >
                                              {name}
                                            </Link>
                                          </Fragment>
                                        ))}
                                        {sideIndex === 1 && sideWon && (
                                          <Trophy
                                            size={14}
                                            className="text-brand md:w-[18px] md:h-[18px]"
                                            aria-hidden="true"
                                          />
                                        )}
                                      </span>
                                    </Fragment>
                                  );
                                })}
                              </span>
                            </div>
                          </td>
                          <td className="hidden md:table-cell whitespace-nowrap px-2 py-3 md:px-6 md:py-6">
                            <div className="flex items-center gap-2 text-zinc-400 text-xs">
                              <Calendar size={14} className="opacity-50" />
                              {battle.releaseDate ? formatBattleDate(battle.releaseDate) : "TBD"}
                            </div>
                          </td>
                          <td className="hidden md:table-cell whitespace-nowrap px-2 py-3 md:px-6 md:py-6">
                            <div className="flex items-center gap-2 text-zinc-100 font-mono text-xs">
                              <span className="w-1 h-1 rounded-full bg-brand/50" />
                              {formatViewCount(battle.views, "—")}
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-2 py-3 md:px-6 md:py-6 text-right md:text-left">
                            <span
                              className={`text-xs md:text-sm font-semibold tracking-wide ${
                                archived ? "text-emerald-300" : "text-brand"
                              }`}
                            >
                              {archived ? "Archived" : "Catalogued"}
                            </span>
                          </td>
                        </BattleRow>
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
