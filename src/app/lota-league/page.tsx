"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Trophy, Eye } from "lucide-react";
import { getLotaLeagueStandings } from "../../data/leaderboards";
import { formatViewCount } from "../../data/viewCounts";
import { hasAvailableMcImage } from "../../data/mcImageAvailability";

type SortMode = "views" | "points" | "appearances" | "wins" | "losses" | "winRate" | "lossRate";

const PAGE_SIZE = 50;

const getRate = (primary: number, secondary: number): number => {
  const total = primary + secondary;
  if (total <= 0) return 0;
  return primary / total;
};

const getWinRate = (wins: number, losses: number) => {
  const total = wins + losses;
  if (total <= 0) return "0.0%";
  return `${((wins / total) * 100).toFixed(1)}%`;
};

export default function LotaLeaguePage() {
  const [sortMode, setSortMode] = useState<SortMode>("points");
  const [currentPage, setCurrentPage] = useState(1);

  const handleSortChange = (mode: SortMode) => {
    setSortMode(mode);
    setCurrentPage(1);
  };

  const standings = useMemo(() => {
    return [...getLotaLeagueStandings()]
      .sort((a, b) => {
        const comparisons: Record<SortMode, number> = {
          views: (b.totalViews || 0) - (a.totalViews || 0),
          points: (b.points ?? 0) - (a.points ?? 0),
          appearances: b.battles - a.battles,
          wins: b.wins - a.wins,
          losses: b.losses - a.losses,
          winRate: getRate(b.wins, b.losses) - getRate(a.wins, a.losses),
          lossRate: getRate(b.losses, b.wins) - getRate(a.losses, a.wins),
        };

        const primary = comparisons[sortMode];
        if (primary !== 0) return primary;
        if (sortMode !== "losses" && a.losses !== b.losses) return a.losses - b.losses;
        if ((b.totalViews || 0) !== (a.totalViews || 0)) return (b.totalViews || 0) - (a.totalViews || 0);
        if (b.battles !== a.battles) return b.battles - a.battles;
        return a.name.localeCompare(b.name);
      })
      .map((mc, index) => ({
        ...mc,
        rank: index + 1,
      }));
  }, [sortMode]);

  const topThree = useMemo(() => standings.slice(0, 3), [standings]);
  const totalPages = Math.max(1, Math.ceil(standings.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedStandings = useMemo(
    () => standings.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [standings, safePage],
  );

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="whitespace-nowrap text-4xl font-display italic uppercase leading-[1.08] pr-1 md:text-6xl">
              LOTA{" "}<span className="ml-1.5 text-brand">League</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-300 md:mt-6 font-sans">
              Compare MCs across all nine archives:{" "}
              <Link href="/pengame" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">PenGame</Link>,{" "}
              <Link href="/gzone" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">Gzone</Link>,{" "}
              <Link href="/dont-flop" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">Don’t Flop</Link>,{" "}
              <Link href="/talk-is-cheap" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">Talk Is Cheap</Link>,{" "}
              <Link href="/prizefighter" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">Prizefighter</Link>,{" "}
              <Link href="/clash-money" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">Clash Money</Link>,{" "}
              <Link href="/king-of-the-ronalds" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">King of the Ronalds</Link>,{" "}
              <Link href="/lord-of-the-mics" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">Lord of the Mics</Link>, and{" "}
              <Link href="/urban-roosters-uk" className="text-white font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-brand hover:text-brand transition-colors">Urban Roosters UK</Link>. The LOTA League brings their recorded battle histories and video views together in one table. Confirmed wins earn three points and losses deduct one; battles without a verified result do not affect points. Sort by points, views, wins, losses, win rate or appearances to explore the standings.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <h3 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
              <Trophy size={14} className="text-brand" /> Current Top 3 {sortMode === "views" ? "(By Views)" : "(By Points)"}
            </h3>
            <div className="grid gap-4">
              {topThree.map((mc, index) => (
                <motion.div
                  key={mc.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-zinc-900/40 p-4 backdrop-blur-sm transition-all hover:border-brand/30"
                >
                  <Link href={`/mc/${mc.slug}`} className="flex min-w-0 flex-1 items-center gap-4" aria-label={`View ${mc.name}'s profile`}>
                    <div className="relative shrink-0">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-zinc-800 text-2xl font-bold italic text-brand sm:h-24 sm:w-24">
                        {hasAvailableMcImage(mc.image) ? (
                          <img src={mc.image} alt={mc.name} className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
                        ) : (
                          mc.name[0]?.toUpperCase()
                        )}
                      </div>
                      <div
                        className={`absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-black ${
                          index === 0
                            ? "border-brand bg-brand text-black"
                            : index === 1
                              ? "border-zinc-400 bg-zinc-400 text-black"
                              : "border-amber-700 bg-amber-700 text-white"
                        }`}
                      >
                        {index + 1}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <h4 className="truncate font-display text-lg italic uppercase transition-colors group-hover:text-brand">
                        {mc.name}
                      </h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                        {mc.wins}W - {mc.losses}L • {formatViewCount(mc.totalViews)} Views
                      </p>
                    </div>
                  </Link>
                  <div className="shrink-0 text-right">
                    <div className="font-display text-2xl italic text-brand">
                      {sortMode === "views" ? formatViewCount(mc.totalViews) : mc.points}
                    </div>
                    <div className="text-[8px] font-bold uppercase tracking-widest text-zinc-400">
                      {sortMode === "views" ? "Views" : "Points"}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <section id="league" className="scroll-mt-24 pb-24">
          <div className="overflow-hidden rounded-3xl border border-white/5 bg-zinc-900/50">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-zinc-900/80 select-none">
                    <th className="hidden px-2 py-3 text-[9px] font-bold uppercase tracking-widest text-zinc-400 md:table-cell md:px-8 md:py-6 md:text-xs">
                      Rank
                    </th>
                    <th className="sticky left-0 z-10 bg-zinc-900 px-3 py-3 text-[9px] font-bold uppercase tracking-widest text-zinc-400 md:static md:bg-transparent md:px-8 md:py-6 md:text-xs">
                      MC Name
                    </th>
                    <th
                      onClick={() => handleSortChange("views")}
                      className={`cursor-pointer px-2 py-3 text-center text-[9px] font-bold uppercase tracking-widest transition-colors hover:text-brand md:px-8 md:py-6 md:text-xs ${
                        sortMode === "views" ? "text-brand" : "text-zinc-400"
                      }`}
                      title="Sort by Total Views"
                    >
                      <span className="inline-flex items-center gap-1"><Eye size={12} /> Views</span>
                    </th>
                    <th
                      onClick={() => handleSortChange("points")}
                      className={`cursor-pointer px-2 py-3 text-center text-[9px] font-bold uppercase tracking-widest transition-colors hover:text-brand md:px-8 md:py-6 md:text-xs ${
                        sortMode === "points" ? "text-brand" : "text-zinc-400"
                      }`}
                      title="Sort by Points (3 per Win, -1 per Loss)"
                    >
                      Points
                    </th>
                    <th
                      onClick={() => handleSortChange("wins")}
                      className={`cursor-pointer px-2 py-3 text-center text-[9px] font-bold uppercase tracking-widest transition-colors hover:text-brand md:px-8 md:py-6 md:text-xs ${
                        sortMode === "wins" ? "text-brand" : "text-zinc-400"
                      }`}
                      title="Sort by Wins"
                    >
                      Wins
                    </th>
                    <th
                      onClick={() => handleSortChange("losses")}
                      className={`cursor-pointer px-2 py-3 text-center text-[9px] font-bold uppercase tracking-widest transition-colors hover:text-brand md:px-8 md:py-6 md:text-xs ${
                        sortMode === "losses" ? "text-brand" : "text-zinc-400"
                      }`}
                      title="Sort by Losses"
                    >
                      Losses
                    </th>
                    <th
                      onClick={() => handleSortChange("winRate")}
                      className={`cursor-pointer px-2 py-3 text-center text-[9px] font-bold uppercase tracking-widest transition-colors hover:text-brand md:px-8 md:py-6 md:text-xs ${
                        sortMode === "winRate" ? "text-brand" : "text-zinc-400"
                      }`}
                      title="Sort by Win Ratio"
                    >
                      Win Ratio
                    </th>
                    <th
                      onClick={() => handleSortChange("appearances")}
                      className={`cursor-pointer px-2 py-3 text-center text-[9px] font-bold uppercase tracking-widest transition-colors hover:text-brand md:px-8 md:py-6 md:text-xs ${
                        sortMode === "appearances" ? "text-brand" : "text-zinc-400"
                      }`}
                      title="Sort by Appearances"
                    >
                      Appearances
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedStandings.map((mc) => (
                    <tr key={mc.id} className="border-b border-white/5 transition-colors hover:bg-white/5">
                      <td className="hidden px-2 py-3 md:table-cell md:px-8 md:py-6">
                        <span className={`font-display text-lg italic md:text-2xl ${mc.rank < 4 ? "text-brand" : "text-zinc-300"}`}>
                          {mc.rank < 10 ? `0${mc.rank}` : mc.rank}
                        </span>
                      </td>
                      <td className="sticky left-0 z-10 bg-zinc-950/95 px-3 py-3 backdrop-blur-sm md:static md:bg-transparent md:px-8 md:py-6">
                        <Link href={`/mc/${mc.slug}`} className="flex items-center gap-2 md:gap-4 group/name">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-zinc-800 text-[10px] font-bold text-brand transition-colors md:h-10 md:w-10 md:text-base">
                            {mc.name[0]?.toUpperCase()}
                          </div>
                          <span className="max-w-[120px] truncate whitespace-nowrap text-[11px] font-bold uppercase italic transition-colors group-hover/name:text-brand sm:max-w-none md:text-lg">
                            {mc.name}
                          </span>
                        </Link>
                      </td>
                      <td className="px-2 py-3 text-center font-mono text-[11px] text-brand md:px-8 md:py-6 md:text-base font-bold">
                        {formatViewCount(mc.totalViews)}
                      </td>
                      <td className="px-2 py-3 text-center text-[11px] font-bold text-zinc-100 md:px-8 md:py-6 md:text-base">
                        {mc.points.toLocaleString()}
                      </td>
                      <td className="px-2 py-3 text-center font-mono text-[11px] text-zinc-300 md:px-8 md:py-6 md:text-base">{mc.wins}</td>
                      <td className="px-2 py-3 text-center font-mono text-[11px] text-zinc-300 md:px-8 md:py-6 md:text-base">{mc.losses}</td>
                      <td className="px-2 py-3 text-center font-mono text-[11px] text-zinc-300 md:px-8 md:py-6 md:text-base">
                        {getWinRate(mc.wins, mc.losses)}
                      </td>
                      <td className="px-2 py-3 text-center font-mono text-[11px] text-zinc-300 md:px-8 md:py-6 md:text-base">{mc.battles}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 bg-zinc-950/60 px-4 py-4 sm:px-8">
                <p className="font-mono text-xs text-zinc-400">
                  Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, standings.length)} of {standings.length.toLocaleString("en-GB")} MCs
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-zinc-200 transition hover:border-brand/50 hover:text-brand disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Prev
                  </button>
                  <span className="px-2 font-mono text-xs text-zinc-400">
                    {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-zinc-200 transition hover:border-brand/50 hover:text-brand disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
            <div className="border-t border-white/5 bg-zinc-950/50 px-4 py-4 sm:px-8">
              <p className="text-center text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                Combined LOTA scoring: 3 Points per Win, -1 Point per Loss • Standings sortable by Total Views, Points, Wins, and Win Ratio
              </p>
            </div>
          </div>
        </section>
      </div>
    </motion.main>
  );
}
