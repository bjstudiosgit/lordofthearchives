import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { getArchiveMcHref } from "../../data/archiveMcProfiles";
import { formatBattleDate } from "../../data/battleDates";
import { formatViewCount } from "../../data/viewCounts";
import { urbanRoostersBattles, urbanRoostersName, urbanRoostersSource } from "../../data/urbanRoosters";

export const metadata = {
  title: "Urban Roosters UK Rap Battles | Lord of the Archives",
  description: "Explore Urban Roosters UK freestyle battles, recordings and MC battle histories.",
  alternates: { canonical: "https://www.lordofthearchives.co.uk/urban-roosters-uk" },
};

const battles = [...urbanRoostersBattles].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
const artistCount = new Set(battles.flatMap((battle) => battle.sides.flat())).size;

export default function UrbanRoostersPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-24 pt-28 text-white sm:px-6 md:pt-32 lg:px-8">
      <header className="flex items-center gap-5 border-b border-white/10 pb-8">
        <Image src="/assets/leagues/urban-roosters-uk-logo.jpg" alt="" width={96} height={96} className="size-16 rounded-xl sm:size-24" />
        <div>
          <h1 className="font-display text-4xl uppercase italic sm:text-6xl">{urbanRoostersName}</h1>
          <p className="mt-2 text-sm text-zinc-400">United Kingdom · {battles.length} battles · {artistCount} MCs</p>
        </div>
      </header>
      <div className="mt-8 overflow-x-auto rounded-3xl border border-white/10 bg-zinc-900/30">
        <table className="w-full min-w-[36rem] text-left">
          <thead className="bg-zinc-900/60 text-xs text-zinc-400">
            <tr>{["Battle", "Released", "Views", "Recording"].map((label) => (
              <th key={label} scope="col" className="px-4 py-4 sm:px-6">{label}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {battles.map((battle) => (
              <tr key={battle.id}>
                <td className="px-4 py-5 font-semibold sm:px-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {battle.sides.map((side, index) => (
                      <Fragment key={index}>
                        {index > 0 && <Link href={battle.href} aria-label={"Open " + battle.title} className="text-xs text-zinc-400 hover:text-brand">VS</Link>}
                        {side.map((name, position) => (
                          <Fragment key={name}>
                            {position > 0 && <span className="text-zinc-400">&amp;</span>}
                            <Link href={getArchiveMcHref(name)} className="hover:text-brand hover:underline">{name}</Link>
                          </Fragment>
                        ))}
                      </Fragment>
                    ))}
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-5 text-sm text-zinc-400 sm:px-6">{battle.releaseDate ? formatBattleDate(battle.releaseDate) : "—"}</td>
                <td className="px-4 py-5 font-mono text-xs sm:px-6">{formatViewCount(battle.views, "—")}</td>
                <td className="px-4 py-5 text-sm text-brand sm:px-6"><Link href={battle.href}>{battle.audioUrl ? "Audio" : "Video"}</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-zinc-400">
        View counts are a snapshot from <a href={urbanRoostersSource} className="text-brand hover:underline">Rap Verdict</a>.
      </p>
    </main>
  );
}
