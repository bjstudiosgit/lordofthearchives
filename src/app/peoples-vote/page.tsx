import Link from "next/link";
import { Eye, Trophy } from "lucide-react";
import { getPeopleChampionStandings } from "../../data/leaderboards";
import { getBattleRouteHref } from "../../data/pengameBattles";
import { hasAvailableMcImage } from "../../data/mcImageAvailability";
import { formatViewCount } from "../../data/viewCounts";

export const metadata = {
  title: "People's Champion Leaderboard | Most Viewed UK Battle MCs",
  description:
    "Lord of the Archives People's Champion leaderboard. Track the most viewed UK battle rap MCs ranked by verified solo YouTube clash views across all eras.",
  alternates: {
    canonical: "https://www.lordofthearchives.co.uk/peoples-vote",
  },
  openGraph: {
    title: "LOTA People's Champion | Lord of the Archives",
    description:
      "See which MCs the public watched most, ranked by cumulative YouTube views from solo rap battles.",
    url: "https://www.lordofthearchives.co.uk/peoples-vote",
    siteName: "Lord of the Archives",
    type: "website",
    images: [
      {
        url: "https://www.lordofthearchives.co.uk/hero-archives-emblem.png",
        width: 1200,
        height: 630,
        alt: "LOTA People's Champion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LOTA People's Champion | Lord of the Archives",
    description:
      "The people's champion leaderboard, ranked by solo battle YouTube views.",
    images: ["https://www.lordofthearchives.co.uk/hero-archives-emblem.png"],
  },
};

const formatFullViews = (views: number): string => views.toLocaleString("en-GB");

export default function PeoplesVotePage() {
  const standings = getPeopleChampionStandings();
  const topThree = standings.slice(0, 3);

  return (
    <main className="min-h-screen pt-32 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-display italic uppercase leading-[1.1] pr-1 md:text-5xl">
              <span className="text-brand">LOTA</span>{" "}<span className="text-white">People&apos;s Champion</span>
            </h1>
            <div className="mt-4 max-w-xl space-y-4 text-sm leading-relaxed text-zinc-400 md:mt-6 md:text-lg">
              <p>
                Lord of the Archives People&apos;s Champion is decided by one brutal measure: the cumulative YouTube views.
                No panel. No favouritism. No politics. No &ldquo;I don&apos;t want to get cancelled&rdquo; wokeness, just the public
                count of who people actually watched.
              </p>
              <p>
                For fairness, the leaderboard counts solo battles only. 2v2 and team clashes are excluded because
                shared videos can distort individual MC rankings. A team battle might pull views because of the
                matchup, the names involved, the teams, or one standout performer. Team battles remain archived
                separately as part of the full battle history. We never forget.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            <h3 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
              <Trophy size={14} className="text-brand" /> Top by Views
            </h3>
            {topThree.map((mc, index) => (
              <Link
                key={mc.id}
                href={`/mc/${mc.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-zinc-900/40 p-4 transition-all hover:border-brand/30"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative shrink-0">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-zinc-800 text-xl font-bold italic text-brand sm:h-20 sm:w-20">
                      {hasAvailableMcImage(mc.image) ? (
                        <img
                          src={mc.image}
                          alt={mc.name}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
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
                      {formatFullViews(mc.totalViews)} solo views
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-display text-2xl italic text-brand">{formatViewCount(mc.totalViews)}</div>
                  <div className="text-[8px] font-bold uppercase tracking-widest text-zinc-400">Solo views</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <section className="pb-24">
          <div className="overflow-hidden rounded-3xl border border-white/5 bg-zinc-900/50">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-zinc-900/80">
                    <th className="hidden px-2 py-3 text-[9px] font-bold uppercase tracking-widest text-zinc-300 md:table-cell md:px-8 md:py-6 md:text-xs">Rank</th>
                    <th className="px-3 py-3 text-[9px] font-bold uppercase tracking-widest text-zinc-300 md:px-8 md:py-6 md:text-xs">MC Name</th>
                    <th className="px-2 py-3 text-center text-[9px] font-bold uppercase tracking-widest text-zinc-300 md:px-8 md:py-6 md:text-xs">Solo Views</th>
                    <th className="px-2 py-3 text-center text-[9px] font-bold uppercase tracking-widest text-zinc-300 md:px-8 md:py-6 md:text-xs">Solo Battles</th>
                    <th className="hidden px-1 py-3 text-center text-[9px] font-bold uppercase tracking-widest text-zinc-300 md:table-cell md:px-8 md:py-6 md:text-xs">Average</th>
                    <th className="hidden px-1 py-3 text-center text-[9px] font-bold uppercase tracking-widest text-zinc-300 md:table-cell md:px-8 md:py-6 md:text-xs">Median</th>
                    <th className="hidden px-2 py-3 text-[9px] font-bold uppercase tracking-widest text-zinc-300 lg:table-cell lg:px-8 lg:py-6 lg:text-xs">Top Battle</th>
                  </tr>
                </thead>
                <tbody>
                  {standings.map((mc) => (
                    <tr key={mc.id} className="border-b border-white/5 transition-colors hover:bg-white/5">
                      <td className="hidden px-2 py-3 md:table-cell md:px-8 md:py-6">
                        <span className={`font-display text-lg italic md:text-2xl ${mc.rank < 4 ? "text-brand" : "text-zinc-300"}`}>
                          {mc.rank < 10 ? `0${mc.rank}` : mc.rank}
                        </span>
                      </td>
                      <td className="px-3 py-3 md:px-8 md:py-6">
                        <Link href={`/mc/${mc.slug}`} className="flex items-center gap-2 md:gap-4 group/name">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-zinc-800 text-[10px] font-bold text-brand transition-colors md:h-10 md:w-10 md:text-base">
                            {mc.name[0]?.toUpperCase()}
                          </div>
                          <span className="whitespace-nowrap text-[11px] font-bold uppercase italic transition-colors group-hover/name:text-brand md:text-lg">
                            {mc.name}
                          </span>
                        </Link>
                      </td>
                      <td className="px-2 py-3 text-center font-mono text-[11px] text-zinc-100 md:px-8 md:py-6 md:text-base">{formatViewCount(mc.totalViews)}</td>
                      <td className="px-2 py-3 text-center font-mono text-[11px] text-zinc-300 md:px-8 md:py-6 md:text-base">{mc.battleCount}</td>
                      <td className="hidden px-1 py-3 text-center font-mono text-[11px] text-zinc-300 md:table-cell md:px-8 md:py-6 md:text-base">{formatViewCount(mc.averageViews)}</td>
                      <td className="hidden px-1 py-3 text-center font-mono text-[11px] text-zinc-300 md:table-cell md:px-8 md:py-6 md:text-base">{formatViewCount(mc.medianViews)}</td>
                      <td className="hidden px-2 py-3 lg:table-cell lg:px-8 lg:py-6">
                        {mc.topBattle ? (
                          <Link href={getBattleRouteHref(mc.topBattle)} className="inline-flex items-center gap-2 text-xs font-bold uppercase text-zinc-300 transition-colors hover:text-brand">
                            <Eye size={14} className="text-brand" />
                            {mc.topBattle.title}
                          </Link>
                        ) : (
                          <span className="text-xs text-zinc-500">No viewed battle</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-white/5 bg-zinc-950/50 px-4 py-4 sm:px-8">
              <p className="text-center text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                Ranked by total views across solo PenGame and Gzone battles
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
