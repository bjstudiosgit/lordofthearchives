import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { getArchiveMcHref } from "../../data/archiveMcProfiles";
import { lordOfTheMicsBattles } from "../../data/lordOfTheMics";
import { formatBattleDate } from "../../data/battleDates";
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
  LEAGUE_INLINE_LINK_CLASS,
  LeagueArchiveLayout,
  LeagueEventSection,
  LeagueHeader,
} from "../../components/league";

const dvdSources: Record<string, string> = {
  LOTM1: "https://www.musicglue.com/lordofthemics/products/lotm-1-and-2-double-dvd",
  LOTM2: "https://www.musicglue.com/lordofthemics/products/lotm-1-and-2-double-dvd",
  LOTM3: "https://www.musicglue.com/lordofthemics/products/lord-of-the-mics-3-cd-slash-dvd-2",
  LOTM4: "https://www.musicglue.com/lordofthemics/products/lord-of-the-mics-4-cd-slash-dvd",
  LOTM5: "https://www.musicglue.com/lordofthemics/products/lord-of-the-mics-5-cd-slash-dvd",
  LOTM6: "https://www.musicglue.com/lordofthemics/products/lord-of-the-mics-6-cd-slash-dvd",
  LOTM7: "https://www.musicglue.com/lordofthemics/products/lord-of-the-mics-7-cd-slash-dvd",
  LOTM8: "https://www.musicglue.com/lordofthemics/products/lord-of-the-mics-8-cd-slash-dvd",
};

export const metadata = {
  title: "Lord of the Mics Battle Catalog | LOTM 1 to 8 Clash History",
  description: "The complete Lord of the Mics (LOTM 1–8) clash catalog. Explore legendary grime battles including Wiley vs Kano, Skepta vs Devilman, Big H vs P Money and more.",
  alternates: {
    canonical: "https://www.lordofthearchives.co.uk/lord-of-the-mics",
  },
  openGraph: {
    title: "Lord of the Mics Battle Catalog | Lord of the Archives",
    description: "A season-by-season catalog of Lord of the Mics clashes, matchups, dates, series and surviving view-count records.",
    url: "https://www.lordofthearchives.co.uk/lord-of-the-mics",
    siteName: "Lord of the Archives",
    type: "website",
    images: [
      {
        url: "https://www.lordofthearchives.co.uk/hero-archives-emblem.png",
        width: 1200,
        height: 630,
        alt: "Lord of the Mics Battle Catalog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lord of the Mics Battle Catalog | Lord of the Archives",
    description: "A season-by-season catalog of Lord of the Mics clashes, matchups, dates, series and surviving view-count records.",
    images: ["https://www.lordofthearchives.co.uk/hero-archives-emblem.png"],
  },
};

const collectionStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Lord of the Mics Battle Catalog",
  description: "A season-by-season catalog of Lord of the Mics clashes, matchups, dates, series and surviving view-count records.",
  url: "https://www.lordofthearchives.co.uk/lord-of-the-mics",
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
      name: "Lord of the Mics",
      item: "https://www.lordofthearchives.co.uk/lord-of-the-mics",
    },
  ],
};

export default function LordOfTheMicsPage() {
  const sortedBattles = [...lordOfTheMicsBattles].sort(
    (a, b) => Number(b.season) - Number(a.season) || (a.seasonOrder ?? 0) - (b.seasonOrder ?? 0),
  );
  const groupedBattles = sortedBattles.reduce<Record<string, typeof sortedBattles>>((groups, battle) => {
    const series = String(battle.customEp ?? battle.subGroup ?? "Archive");
    groups[series] = groups[series] || [];
    groups[series].push(battle);
    return groups;
  }, {});
  const formatLotmDate = (date: string | undefined) => {
    if (!date) return "TBD";
    return date.endsWith("-01-01") ? date.slice(0, 4) : formatBattleDate(date);
  };

  return (
    <LeagueArchiveLayout structuredData={[collectionStructuredData, breadcrumbStructuredData]}>
      <LeagueHeader
        logoSrc="/assets/leagues/lord-of-the-mics-logo.png"
        logoWidth={240}
        logoHeight={240}
        title={
          <>
            Lord of the <span className="text-brand">Mics</span>
          </>
        }
        description={
          <>
            Lord of the Mics (LOTM) is the foundational genesis of modern British clash culture. In 2004, Boy Better Know producer Jammer crammed East London&apos;s deadliest pirate radio MCs into his parents&apos; Leytonstone basement (E17), filming legendary clashes with a single handheld camcorder. Pressed onto physical bootleg DVDs and traded through barbershops and car boots, LOTM established iconic rivalries that defined grime music history. Explore the complete season tracklists from LOTM 1 through LOTM 8, view landmark bouts including Wiley vs Kano, Skepta vs Devilman, and Big H vs P Money, and access fighter dossiers across{" "}
            <Link href="/mcs" className={LEAGUE_INLINE_LINK_CLASS}>
              the MC directory
            </Link>
            .
          </>
        }
      />

      {Object.entries(groupedBattles).map(([series, battles]) => {
        const num = series.replace(/\D/g, "");
        const sectionId = num ? `lotm-${num}` : series.toLowerCase().replace(/[^a-z0-9]+/g, "-");

        return (
          <LeagueEventSection
            key={series}
            id={sectionId}
            title={series}
            subtitle={
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">
                {series === "LOTM9"
                  ? "Released footage from an unreleased edition."
                  : `Catalogued ${battles[0]?.date?.slice(0, 4)} clashes from the official DVD tracklist.`}{" "}
                {dvdSources[series] && (
                  <a
                    href={dvdSources[series]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:rounded-sm"
                  >
                    Check tracklist <ExternalLink size={13} className="inline" aria-hidden="true" />
                  </a>
                )}
                {series === "LOTM9" && (
                  <a
                    href="https://grmdaily.com/lord-of-the-mics-9-exclusive-footage/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:rounded-sm"
                  >
                    Release context <ExternalLink size={13} className="inline" aria-hidden="true" />
                  </a>
                )}
              </p>
            }
          >
            <BattleArchiveTable>
              {battles.map((battle, index) => {
                const winner = (battle.communityVerdict?.winner ?? battle.winner)?.toLowerCase();
                const winnerLabel = battle.communityVerdict ? "Community winner" : "Winner";
                const battleHref = `/lord-of-the-mics/${battle.slug}`;

                return (
                  <BattleArchiveRow key={battle.id} href={battleHref}>
                    <BattleEpisodeCell
                      label={`${series} EP ${index + 1}`}
                      href={battleHref}
                      ariaLabel={`View ${series} EP ${index + 1}: ${battle.title}`}
                    />
                    <BattleMatchupCell>
                      <BattleSides
                        sides={[
                          {
                            participants: [
                              {
                                name: battle.mc1,
                                href: getArchiveMcHref(battle.mc1),
                                isWinner: winner === battle.mc1.toLowerCase(),
                                winnerLabel,
                              },
                            ],
                          },
                          {
                            participants: [
                              {
                                name: battle.mc2,
                                href: getArchiveMcHref(battle.mc2),
                                isWinner: winner === battle.mc2.toLowerCase(),
                                winnerLabel,
                              },
                            ],
                          },
                        ]}
                        battleHref={battleHref}
                        vsAriaLabel={`View ${battle.title}`}
                      />
                    </BattleMatchupCell>
                    <BattleDateCell
                      label={formatLotmDate(battle.date)}
                      title={battle.date?.endsWith("-01-01") ? "Release year" : "Release date"}
                    />
                    <BattleViewsCell label={formatViewCount(battle.views, "\u2014")} />
                    <BattleStatusCell status={battle.clashSummary?.trim() ? "Archived" : "Catalogued"} />
                  </BattleArchiveRow>
                );
              })}
            </BattleArchiveTable>
          </LeagueEventSection>
        );
      })}
    </LeagueArchiveLayout>
  );
}
