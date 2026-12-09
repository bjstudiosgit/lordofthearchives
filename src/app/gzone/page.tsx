import { ExternalLink } from "lucide-react";
import { formatBattleDate } from "../../data/battleDates";
import { gzoneBattles } from "../../data/gzone";
import { getMcProfileHref } from "../../data/mcs";
import { getBattleRouteHref } from "../../data/pengameBattles";
import { formatViewCount } from "../../data/viewCounts";
import { hasCompletedBattleAnalysis } from "../../data/battleTypes";
import {
  BattleArchiveRow,
  BattleArchiveTable,
  BattleDateCell,
  BattleEpisodeCell,
  BattleMatchupCell,
  BattleSides,
  BattleStatusCell,
  BattleViewsCell,
  LeagueArchiveLayout,
  LeagueEventSection,
  LeagueHeader,
} from "../../components/league";

export const metadata = {
  title: "Gzone Rap Battle Archive | 140 BPM Grime Clashes & Videos",
  description: "Official Gzone battle archive. Watch 140 BPM grime clashes recorded live in the Peacock Gym boxing ring, with referee decisions and fighter statistics.",
  alternates: {
    canonical: "https://www.lordofthearchives.co.uk/gzone",
  },
  openGraph: {
    title: "Gzone Rap Battle Archive | 140 BPM Grime Clashes & Videos",
    description: "Official Gzone battle archive. Watch 140 BPM grime clashes recorded live in the Peacock Gym boxing ring, with referee decisions and fighter statistics.",
    url: "https://www.lordofthearchives.co.uk/gzone",
    siteName: "Lord of the Archives",
    type: "website",
    images: [
      {
        url: "https://www.lordofthearchives.co.uk/hero-archives-emblem.png",
        width: 1200,
        height: 630,
        alt: "Gzone Battle Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gzone Rap Battle Archive | 140 BPM Grime Clashes & Videos",
    description: "Official Gzone battle archive. Watch 140 BPM grime clashes recorded live in the Peacock Gym boxing ring, with referee decisions and fighter statistics.",
    images: ["https://www.lordofthearchives.co.uk/hero-archives-emblem.png"],
  },
};

const collectionStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Gzone Rap Battle Archive",
  description: "Gzone Season 1 battle archive, clash analysis and league standings.",
  url: "https://www.lordofthearchives.co.uk/gzone",
  isPartOf: {
    "@type": "WebSite",
    name: "Lord of the Archives",
    url: "https://www.lordofthearchives.co.uk",
  },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.lordofthearchives.co.uk/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Gzone",
      item: "https://www.lordofthearchives.co.uk/gzone",
    },
  ],
};

export default function GzonePage() {
  const sortedBattles = [...gzoneBattles].sort((a, b) => (a.seasonOrder || 0) - (b.seasonOrder || 0));

  return (
    <LeagueArchiveLayout structuredData={[collectionStructuredData, breadcrumbStructuredData]}>
      <LeagueHeader
        logoSrc="/assets/leagues/gzone-logo.png"
        logoWidth={240}
        logoHeight={240}
        title="Gzone"
        description={
          <>
            When Ginga Jay&apos;s PenGame chapter ended, another door opened: Gzone. Jay built a battle league with its own ring, its own rules, and no shortage of noise. At Peacock Gym in Canning Town, MCs trade rapid-fire bars over grime beats while the crowd calls for reloads. Then Darren &ldquo;The Dentist&rdquo; Stewart joined the hosting team, bringing a fighter&apos;s presence to a show that already felt like a title bout. Season 1 throws Deeno, Tapped24, Roman, Marni Gramz, Ryno and more into the mix.
          </>
        }
      />

      <LeagueEventSection
        id="season-1"
        title="Gzone Season 1 Most Wanted"
        subtitle="Season 1 features DEENO, TAPPED24, PR1NC3, ROMAN, LDN MIKEZ, DELUXX, CJ ZINO, PROTY, RENZO, BTIZZ, RYNO, TYMELESS, AJNA, NATTYEBK, MARNI GRAMZ, 1FLAYMR, BADEE HARZ, Z.K, 7WXVE and K.I.M.E."
      >
        <BattleArchiveTable>
          {sortedBattles.map((battle) => {
            const analysisComplete = hasCompletedBattleAnalysis(battle);
            const battleHref = analysisComplete ? getBattleRouteHref(battle) : undefined;
            const [mc1Name, mc2Name] = battle.title.split(" vs ");
            const statusLabel =
              battle.statusNote === "Video in production"
                ? battle.statusNote
                : analysisComplete
                  ? battle.statusNote || "Archived"
                  : "Catalogued";

            return (
              <BattleArchiveRow
                key={battle.id}
                href={battleHref ?? battle.videoUrl ?? undefined}
              >
                <BattleEpisodeCell
                  label={battle.customEp}
                  href={battleHref}
                  ariaLabel={`Episode ${battle.customEp} details`}
                />
                <BattleMatchupCell>
                  <BattleSides
                    sides={[
                      {
                        participants: [
                          {
                            name: mc1Name,
                            href: getMcProfileHref(battle.mc1),
                            isWinner: battle.winner === battle.mc1,
                          },
                        ],
                      },
                      {
                        participants: [
                          {
                            name: mc2Name,
                            href: getMcProfileHref(battle.mc2),
                            isWinner: battle.winner === battle.mc2,
                          },
                        ],
                      },
                    ]}
                    battleHref={battleHref}
                    vsAriaLabel={`Read ${mc1Name} vs ${mc2Name} analysis`}
                  />
                </BattleMatchupCell>
                <BattleDateCell label={formatBattleDate(battle.date)} />
                <BattleViewsCell label={formatViewCount(battle.views, "\u2014")} />
                <BattleStatusCell status={statusLabel} />
              </BattleArchiveRow>
            );
          })}
        </BattleArchiveTable>
      </LeagueEventSection>

      <LeagueEventSection id="royal-rumble" title="Royal Rumble">
        <div className="space-y-3">
          <a
            href="https://www.youtube.com/watch?v=d5YMlQZdNO4"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-900/20 px-5 py-4 text-sm md:text-base font-medium text-zinc-200 transition-colors hover:border-brand/40 hover:bg-brand/[0.06] hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
          >
            <span>EP1: The Royal Rumble — 4 September 2026</span>
            <ExternalLink size={15} className="shrink-0 text-zinc-400" aria-hidden="true" />
          </a>
          <a
            href="https://www.youtube.com/watch?v=Cjh9PfQYe44"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-900/20 px-5 py-4 text-sm md:text-base font-medium text-zinc-200 transition-colors hover:border-brand/40 hover:bg-brand/[0.06] hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
          >
            <span>EP2: Day of Reckoning</span>
            <ExternalLink size={15} className="shrink-0 text-zinc-400" aria-hidden="true" />
          </a>
        </div>
      </LeagueEventSection>
    </LeagueArchiveLayout>
  );
}
