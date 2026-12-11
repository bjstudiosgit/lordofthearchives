import type { CSSProperties } from "react";
import grid from "./LeagueGrid.module.css";
import ArchiveTimeline, { type ArchiveLeague } from "./ArchiveTimeline";
import ArchiveHero from "./ArchiveHero";
import heroStyles from "./ArchiveHero.module.css";
import { urbanRoostersBattles, urbanRoostersName, urbanRoostersPath } from "../data/urbanRoosters";
import Link from "next/link";
import { dontFlopBattles } from "../data/dontFlop";
import { allProfileMcs } from "../data/archiveMcProfiles";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { pengameBattles } from "../data/pengameBattles";
import { gzoneBattles } from "../data/gzone";
import { lordOfTheMicsBattles } from "../data/lordOfTheMics";
import { prizefighterBattles } from "../data/prizefighter";
import { talkIsCheapSeries } from "../data/talkIsCheap";
import { clashMoneyBattles } from "../data/clashMoney";
import { kingOfTheRonaldsBattles } from "../data/kingOfTheRonalds";
import talkIsCheapViews from "../data/talkIsCheapViews.json";
import { formatViewCount, parseViewCount } from "../data/viewCounts";

const archiveLeagues: ArchiveLeague[] = [
  {
    step: "01",
    year: "2004",
    name: "Lord of the Mics",
    logo: "lord-of-the-mics-logo.png",
    colour: "#a78bfa",
    archivePeriod: "2004–2020",
    href: "/lord-of-the-mics",
    leagueHref: null,
    count: lordOfTheMicsBattles.length,
    location: "Leytonstone, East London",
    story: "Jammer took the sound of pirate radio into his basement with a camcorder and a pair of MCs. Kano and Wiley’s clash travelled hand to hand on DVD. Two years later, Skepta faced Devilman.",
    highlights: [
      [2004, "LOTM 1", "Kano vs Wiley", "/lord-of-the-mics/kano-vs-wiley", "lotm-1"],
      [2006, "LOTM 2", "Skepta vs Devilman", "/lord-of-the-mics/skepta-vs-devilman", "lotm-2"],
      [2011, "LOTM 3", "Sox vs Kozzie", "/lord-of-the-mics/sox-vs-kozzie", "lotm-3"],
      [2014, "LOTM 6", "P Money vs Big H", "/lord-of-the-mics/p-money-vs-big-h", "lotm-6"],
      [2015, "LOTM 7", "Lady Lykez vs Sox", "/lord-of-the-mics/lady-lykez-vs-sox", "lotm-7"],
      [2019, "LOTM 8", "Funky Dee vs Mischief", "/lord-of-the-mics/funky-dee-vs-mischief", "lotm-8"],
      [2020, "Later footage", "Skinner vs CY", "/lord-of-the-mics/skinner-vs-cy"],
    ],
  },
  {
    step: "df",
    year: "2008",
    name: "Don’t Flop",
    logo: "dont-flop-logo.png",
    colour: "#ffffff",
    archivePeriod: "2008 · Catalogue",
    href: "/dont-flop",
    leagueHref: null,
    count: dontFlopBattles.length,
    location: "United Kingdom",
    story: "Don’t Flop brought US and UK battlers onto the same cards. At Cable in London, Shotty Horroh faced Arsonal during the fourth birthday weekend. A year later, Tony D faced Chris Leese in Leeds.",
    highlights: [
      [2012, "4th Birthday", "Shotty Horroh vs Arsonal", "/dont-flop/shotty-horroh-vs-arsonal-eFQcyAHCT9s", "fourth-birthday-day-2"],
      [2013, "5th Birthday", "Tony D vs Chris Leese", "/dont-flop/chris-leese-vs-tony-d-f6hzFDDw2gQ", "fifth-birthday-weekend"],
      [2014, "Raise the Bar", "Tony D vs Youthoracle", "/dont-flop/tony-d-vs-youthoracle-DYHVIW-iBzo", "raise-the-bar-nottingham"],
      [2015, "A3C", "MarvWon vs Uno Lavoz", "/dont-flop/uno-lavoz-vs-marvwon--ZoMdwq_-Ww", "a3c-2015"],
      [2019, "Bristol", "Craft-D vs Quill", "/dont-flop/quill-vs-craft-d-awvqRKaMk_s", "bristol-2019"],
      [2023, "Institution XV", "Quill vs Gemin1", "/dont-flop/quill-vs-gemin1-2023-sLck6hADQ6s", "institution-xv"],
      [2024, "CheckPoint 5", "Zen vs MarvWon", "/dont-flop/zen-vs-marvwon-aKDhw59W8pA", "checkpoint-5"],
    ],
  },
  {
    step: "02",
    year: "2011",
    name: "Prizefighter",
    logo: "prizefighter-logo.png",
    colour: "#eab308",
    href: "/prizefighter",
    leagueHref: "/prizefighter/league",
    count: prizefighterBattles.length,
    location: "Birmingham, West Midlands",
    story: "DJ Mikee’s Birmingham tournament put eight grime MCs into a knockout draw with a belt and prize money at stake. The recordings span the early Silk City Radio clashes and the later Ozone seasons.",
    highlights: [
      [2013, "Prizefighter 1", "Gritz vs BDot U", "/prizefighter/gritz-vs-bdot-u", "prizefighter-1"],
      [2014, "Prizefighter 5", "Big Hypes vs Nitro Clack", "/prizefighter/big-hypes-vs-nitro-clack", "prizefighter-5"],
      [2015, "Prizefighter 8", "Firedon vs Psolja", "/prizefighter/firedon-vs-psolja", "prizefighter-8"],
      [2024, "Ozone S1", "RGG Tech vs Trickyy", "/prizefighter/rgg-tech-vs-trickyy", "season-1"],
      [2025, "Ozone S4", "Jynx vs Ricko", "/prizefighter/jynx-vs-ricko", "season-4"],
      [2026, "Ozone S6", "Flowen vs Akzzey", "/prizefighter/flowen-vs-akzzey", "season-6"],
    ],
  },
  {
    step: "03",
    year: "2014",
    name: "King of the Ronalds",
    logo: "king-of-the-ronalds-logo.png",
    colour: "#f59e0b",
    archivePeriod: "2014–2020",
    href: "/king-of-the-ronalds",
    leagueHref: null,
    count: kingOfTheRonaldsBattles.length,
    location: "The Old Red Lion, Islington",
    story: "Bowski and Micky Worthless started King of the Ronalds in a pub cellar in Islington. The crowd was close enough to get in on the jokes. Bowski was still battling at the final event, opposite Loxy.",
    highlights: [
      [2014, "Opening year", "Hulk vs Big J", "/king-of-the-ronalds/hulk-vs-big-j"],
      [2016, "2 July", "Bard vs Pamflit", "/king-of-the-ronalds/bard-vs-pamflit"],
      [2017, "12 July", "Ferro vs JoJo Loco", "/king-of-the-ronalds/ferro-vs-jojo-loco"],
      [2018, "A Few Good Men", "Bobby Rex vs Bilzar", "/king-of-the-ronalds/bobby-rex-vs-bilzar"],
      [2019, "Scotland vs England 3", "Bowski vs Bold Yin", "/king-of-the-ronalds/bowski-vs-bold-yin"],
      [2020, "We Won", "Loxy vs Bowski", "/king-of-the-ronalds/loxy-vs-bowski"],
    ],
  },
  {
    step: "04",
    year: "2015",
    name: "Clash Money",
    logo: "clash-money-logo.png",
    colour: "#22c55e",
    archivePeriod: "2015–2016",
    href: "/clash-money",
    leagueHref: null,
    count: clashMoneyBattles.length,
    location: "Leeds, Nottingham & Manchester",
    story: "Clash Money took battles up the M1. New arrivals competed in the Trials, while the main stage put solo clashes and doubles on the same bill. Dialect met Raptor Warhurst and Unanymous within weeks of each other.",
    highlights: [
      [2015, "Main stage", "Youthoracle vs Blizzard", "/clash-money/youthoracle-vs-blizzard", "main"],
      [2015, "Main stage", "Dialect vs Raptor Warhurst", "/clash-money/dialect-vs-raptor-warhurst", "main"],
      [2015, "The Trials", "Blunt Ted vs Grazza", "/clash-money/blunt-ted-vs-grazza", "trials"],
      [2015, "Main stage", "Unanymous vs Dialect", "/clash-money/unanymous-vs-dialect", "main"],
      [2016, "The Trials", "Tubz vs Tez", "/clash-money/tubz-vs-tez", "trials"],
      [2016, "Main stage", "Youthoracle vs Pedro", "/clash-money/youthoracle-vs-pedro", "main"],
    ],
  },
  {
    step: "05",
    year: "2019",
    name: "Talk Is Cheap",
    logo: "talk-is-cheap-logo.png",
    colour: "#38bdf8",
    href: "/talk-is-cheap",
    leagueHref: null,
    count: talkIsCheapSeries.reduce((total, series) => total + series.battles.length, 0),
    location: "Leeds & Birmingham",
    story: "Talk Is Cheap opened at Belgrave Music Hall in Leeds with Verbal Warning. After five years away, the league returned to Leeds for Resurgence and took Inception to Birmingham in 2026.",
    highlights: [
      [2019, "Verbal Warning", "Trickyy vs Ricko", "/talk-is-cheap/trickyy-vs-ricko", "verbal-warning"],
      [2019, "Initiation", "Swiftz vs Blxtz", "/talk-is-cheap/swiftz-vs-blxtz", "initiation"],
      [2024, "Resurgence", "Flowen vs Blxtz", "/talk-is-cheap/flowen-vs-blxtz", "resurgence"],
      [2026, "Inception", "Afrodon vs Anbu Sensei", "/talk-is-cheap/afrodon-vs-anbu-sensei", "inception"],
      [2026, "Proving Grounds", "7Wxve vs Akzzey", "/talk-is-cheap/7-wxve-vs-akzzey", "proving-grounds"],
      [2026, "The Chosen Pt. 1", "GVO Mikez vs Sam Essay", "/talk-is-cheap/gvo-mikez-vs-sam-essay", "the-chosen-pt-1"],
    ],
  },
  {
    step: "06",
    year: "2020",
    name: "PenGame",
    logo: "pengame-logo.png",
    colour: "#e63946",
    href: "/pengame",
    leagueHref: "/league",
    count: pengameBattles.length,
    location: "London, UK",
    story: "Margs asked MCs to record over his beat in 2017. Three years later, F-Don and Aymuni opened PenGame’s first filmed season. The format grew to include judged divisions, doubles and a Champions League.",
    highlights: [
      [2020, "Season 1", "F-Don vs Aymuni", "/battle/fdonvsaymuni", "season-1"],
      [2021, "Season 2", "Frizz Price vs Ren DMC", "/battle/frizzpricevsrendmc", "season-2"],
      [2023, "Season 4", "Skamz vs Dan Dannah", "/battle/skamzvsdandannah", "season-4"],
      [2024, "Season 5", "Marni Gramz vs WHOISORION", "/battle/gramsvswhoisorion", "season-5"],
      [2025, "Season 5", "WHOISORION vs Zen", "/battle/whoisorionvszen", "season-5"],
      [2026, "Champions League", "Anbu Sensei vs WHOISORION", "/battle/anbusenseivswhoisorion", "season-champions-league"],
    ],
  },
  {
    step: "07",
    year: "2024",
    name: "Gzone",
    logo: "gzone-logo.png",
    colour: "#f97316",
    href: "/gzone",
    leagueHref: "/gzone/league",
    count: gzoneBattles.length,
    location: "Peacock Gym, Canning Town",
    story: "Ginga Jay took the clash into a boxing ring at Peacock Gym. MCs trade eight bars at a time over grime instrumentals while the crowd calls for reloads. Deeno and Tapped24 opened the Most Wanted series.",
    highlights: [
      [2025, "Episode 1", "Deeno vs Tapped24", "/battle/deenovstapped24", "season-1"],
      [2026, "Episode 2", "PR1NC3 vs Roman", "/battle/pr1nc3vsroman", "season-1"],
      [2026, "Episode 9", "Tapped24 vs Roman", "/battle/tapped24vsroman", "season-1"],
      [2026, "Episode 19", "1FLAYMR vs CJ Zino", "/battle/1flaymrvscjzino", "season-1"],
      [2026, "Episode 31", "Mello vs Ryno", "/battle/mellovsryno", "season-1"],
      [2026, "Episode 33", "Deeno vs Kime", "/battle/deenovskime", "season-1"],
    ],
  },
  {
    step: "uruk",
    year: "2025",
    name: urbanRoostersName,
    logo: "urban-roosters-uk-logo.jpg",
    colour: "#a3e635",
    href: urbanRoostersPath,
    leagueHref: null,
    count: urbanRoostersBattles.length,
    location: "United Kingdom",
    story: "Urban Roosters UK brought the Freestyle Master Series format to the UK. MCs had to work objects into their bars in the studio before the live Road to FMS shows hosted by NoLay and Bluey Bluetooth.",
    highlights: [
      [2025, "UK Battle Series", "Eklipse vs Tenant", "/urban-roosters-uk/sVLWwVgjFqA"],
      [2026, "UK Battle Series", "DineroX20 vs Danny Jaqq", "/urban-roosters-uk/Qc_K20vXUe8"],
      [2026, "UK Battle Series", "Mello vs OT", "/urban-roosters-uk/XXT7zsPE7-s"],
      [2026, "Road to FMS", "Red Wolf vs T Conz", "/urban-roosters-uk/lFcxE4pkWEk"],
      [2026, "Road to FMS", "Genes1s vs Afrodon", "/urban-roosters-uk/4bRoZCdgtgg"],
      [2026, "Road to FMS", "Tenant vs A Petrelli", "/urban-roosters-uk/tjwYl2xcICQ"],
    ],
  },
];

export default function IntroVideo() {
  const archivedBattleCount = archiveLeagues.reduce((total, era) => total + era.count, 0);
  const rankedLeagues = [...archiveLeagues].sort((a, b) => b.count - a.count);
  const sumViews = (battles: { views?: string | number | null }[]) =>
    battles.reduce((total, battle) => total + parseViewCount(battle.views), 0);
  const leagueViews: Record<string, number | null> = {
    [urbanRoostersName]: sumViews(urbanRoostersBattles),
    "Don’t Flop": sumViews(dontFlopBattles),
    PenGame: sumViews(pengameBattles),
    "King of the Ronalds": null,
    "Clash Money": null,
    "Lord of the Mics": sumViews(lordOfTheMicsBattles),
    Prizefighter: sumViews(prizefighterBattles),
    Gzone: sumViews(gzoneBattles),
    "Talk Is Cheap": talkIsCheapSeries.reduce(
      (total, series) => total + series.battles.reduce(
        (seriesTotal, [, , videoId]) => seriesTotal + ((talkIsCheapViews as Record<string, number>)[videoId] ?? 0), 0,
      ), 0,
    ),
  };
  const recordedViewTotal = Object.values(leagueViews).reduce<number>((total, views) => total + (views ?? 0), 0);

  return (
    <>
      <div className={heroStyles.cover}>
        <ArchiveHero
          leagues={archiveLeagues.map(({ name, href }) => ({ name, href }))}
          stats={[
            { value: archivedBattleCount.toLocaleString("en-GB"), label: "Battles", href: "#hero-archives" },
            { value: allProfileMcs.length.toLocaleString("en-GB"), label: "MCs", href: "/mcs" },
            { value: String(archiveLeagues.length), label: "Leagues", href: "#leagues" },
            { value: formatViewCount(recordedViewTotal), label: "Views", href: "#league-comparison-heading" },
          ]}
        />

        <nav id="leagues" aria-label="Choose a battle league" className="border-y border-neutral-500/30 py-8 sm:py-10">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-end justify-between gap-2 border-b border-neutral-500/40 pb-4 sm:gap-4">
              <h2 className="font-display text-2xl uppercase italic text-white max-[761px]:text-black max-[360px]:text-xl sm:text-3xl">League archives</h2>
              <a href="#league-comparison-heading" className="inline-flex items-center gap-1.5 text-sm font-semibold text-black hover:underline max-[375px]:text-xs">Compare leagues <ArrowUpRight size={16} /></a>
            </div>
            <div className={grid.leagues}>
              {[...archiveLeagues].reverse().map((stop) => (
                <Link
                  key={stop.href}
                  href={stop.href}
                  className={grid.card}
                  style={{ "--accent": stop.colour } as CSSProperties}
                  aria-label={`Explore ${stop.name} archive, ${stop.count.toLocaleString("en-GB")} battles`}
                >
                  <span className={grid.copy}>
                    <span className={grid.period}>{stop.archivePeriod ?? `${stop.year}–ongoing`}</span>
                    <span className={grid.name}>{stop.name}</span>
                    <span className={grid.total}>
                      <strong>{stop.count.toLocaleString("en-GB")}</strong> Battles
                      <ArrowUpRight aria-hidden="true" size={19} />
                    </span>
                  </span>
                  <span className={grid.disc} aria-hidden="true">
                    <span className={grid.label}>
                      <Image src={`/assets/leagues/${stop.logo}`} alt="" width={240} height={240} />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <section aria-labelledby="league-comparison-heading" className="border-b border-neutral-500/30 py-12 text-black sm:py-16">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-neutral-500/40 pb-4">
              <div>
                <h2 id="league-comparison-heading" className="font-display text-2xl uppercase italic text-white max-[761px]:text-black sm:text-3xl">Progress so far</h2>
              </div>
              <p className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs font-medium uppercase tracking-wider max-[360px]:text-[10px] sm:gap-x-3 sm:tracking-widest">
                <span>{archivedBattleCount.toLocaleString("en-GB")} total battles</span>
                <span aria-hidden="true">·</span>
                <span>{formatViewCount(recordedViewTotal)} recorded views</span>
              </p>
            </div>
            <div className="mb-3 hidden grid-cols-[11rem_minmax(0,1fr)_3.5rem_7rem] gap-x-5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black/80 sm:grid">
              <span className="min-[761px]:text-zinc-400">League</span><span /><span className="text-right">Battles</span><span className="text-right">YouTube views</span>
            </div>
            <div className="space-y-4">
              {rankedLeagues.map((stop) => (
                <div key={stop.href} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-4 gap-y-2 sm:grid-cols-[11rem_minmax(0,1fr)_3.5rem_7rem] sm:gap-x-5">
                  <Link href={stop.href} className="text-sm font-semibold text-white max-[761px]:text-black hover:underline hover:underline-offset-4">{stop.name}</Link>
                  <div className="col-span-3 h-3 bg-zinc-900 outline-1 outline-black sm:col-span-1 sm:col-start-2 sm:row-start-1" role="img" aria-label={`${stop.name}: ${stop.count} indexed battles`}>
                    <div className="h-full" style={{ width: `${(stop.count / rankedLeagues[0].count) * 100}%`, backgroundColor: stop.colour }} />
                  </div>
                  <span className="col-start-2 row-start-1 text-right font-mono text-sm font-bold sm:col-start-3">{stop.count.toLocaleString("en-GB")}</span>
                  <span className="col-start-3 row-start-1 text-right font-mono text-sm font-medium sm:col-start-4" aria-label={`${stop.name} recorded YouTube views: ${leagueViews[stop.name] === null ? "not available" : leagueViews[stop.name]?.toLocaleString("en-GB")}`}>
                    {leagueViews[stop.name] === null ? "—" : formatViewCount(leagueViews[stop.name])}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <ArchiveTimeline leagues={archiveLeagues} />
    </>
  );
}
