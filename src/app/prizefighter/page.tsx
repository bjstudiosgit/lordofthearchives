import Link from "next/link";
import { formatBattleDate } from "../../data/battleDates";
import { formatViewCount } from "../../data/viewCounts";
import { getArchiveMcHref, getArchiveMcId, getArchiveMcName } from "../../data/archiveMcProfiles";
import {
  getLegacyPrizefighterBattleSlug,
  getPrizefighterBattleSlug,
  prizefighterEditions,
  prizefighterClashData,
} from "../../data/prizefighter";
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

export const metadata = {
  title: "Ozone Prizefighter Battle Archive | 8-Man Grime Knockouts",
  description: "Explore Birmingham and Midlands 8-man grime knockout battles from Prizefighter and Ozone across 2011–2024, featuring Devilman, Sox, Jaykae and F-Don.",
  alternates: { canonical: "https://www.lordofthearchives.co.uk/prizefighter" },
  openGraph: {
    title: "Ozone Prizefighter Battle Archive | Lord of the Archives",
    description: "Explore Classic Prizefighter and Ozone matchups, tournament rounds and recording availability by edition and season.",
    url: "https://www.lordofthearchives.co.uk/prizefighter",
    siteName: "Lord of the Archives",
    type: "website",
    images: [
      {
        url: "https://www.lordofthearchives.co.uk/hero-archives-emblem.png",
        width: 1200,
        height: 630,
        alt: "Ozone Prizefighter Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ozone Prizefighter Battle Archive | Lord of the Archives",
    description: "Explore Classic Prizefighter and Ozone matchups, tournament rounds and recording availability by edition and season.",
    images: ["https://www.lordofthearchives.co.uk/hero-archives-emblem.png"],
  },
};

const collectionStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Ozone Prizefighter Battle Archive",
  description: "Explore Classic Prizefighter and Ozone matchups, tournament rounds and recording availability by edition and season.",
  url: "https://www.lordofthearchives.co.uk/prizefighter",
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
      name: "Ozone Prizefighter",
      item: "https://www.lordofthearchives.co.uk/prizefighter",
    },
  ],
};

export default function PrizefighterPage() {
  return (
    <LeagueArchiveLayout structuredData={[collectionStructuredData, breadcrumbStructuredData]}>
      <LeagueHeader
        logoSrc="/assets/leagues/prizefighter-logo.png"
        logoWidth={320}
        logoHeight={180}
        title={
          <>
            Ozone <span className="text-brand">Prizefighter</span>
          </>
        }
        description={
          <>
            Prizefighter brought an electric tournament dynamic to British clash culture. Conceived in Birmingham by producer DJ Mikee to provide Midlands grime artists with a dedicated national battleground, the platform pitted 8 contenders into sudden-death elimination brackets for cash prizes and championship belts. From legendary early radio wars broadcast on Silk City Radio to modern Ozone revival stages, explore indexed tournament rounds, verify fighter scores, or consult the{" "}
            <Link href="/prizefighter/league" className={LEAGUE_INLINE_LINK_CLASS}>
              official Prizefighter points table
            </Link>
            .
          </>
        }
      />

      {["Ozone", "Classic"].map((era) => (
        <section key={era} id={era.toLowerCase()} className="mb-14 scroll-mt-32">
          <h2 className="mb-6 font-display text-3xl uppercase italic text-brand">{era} era</h2>
          <div>
            {prizefighterEditions
              .filter((edition) => edition.era === era)
              .sort((a, b) => {
                const seasonNum = (name: string) => Number(name.match(/^Season\s+(\d+)/i)?.[1] ?? -1);
                return (
                  seasonNum(b.edition) - seasonNum(a.edition) ||
                  b.year.localeCompare(a.year) ||
                  Number(b.edition.match(/\d+/)?.[0] ?? 0) - Number(a.edition.match(/\d+/)?.[0] ?? 0)
                );
              })
              .map((edition) => (
                <LeagueEventSection
                  key={`${edition.edition}-${edition.year}`}
                  id={edition.edition.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                  headingLevel="h3"
                  title={edition.edition}
                  subtitle={
                    `${edition.year || "Year not recorded"} \u00b7 ${edition.battles.length} battles` +
                    (edition.edition === "Season 5 (DJ Edition)"
                      ? " \u00b7 Streamed live on DJ Big Mikee / BSR between MC Seasons 4 and 6"
                      : "")
                  }
                >
                  <BattleArchiveTable caption={`${era} ${edition.edition} ${edition.year} matchups`}>
                    {edition.battles.map((battle, index) => {
                      const slug = getPrizefighterBattleSlug(edition, battle);
                      const battleHref = `/prizefighter/${slug}`;
                      const clashData =
                        prizefighterClashData[getLegacyPrizefighterBattleSlug(edition, battle)] ??
                        prizefighterClashData[slug];
                      const isArchived = Boolean(clashData?.clashSummary?.trim());
                      const isDraw = Boolean(clashData?.winner?.toLowerCase().includes("draw"));
                      const winnerId = !isDraw && clashData?.winner ? getArchiveMcId(clashData.winner) : undefined;

                      const allParticipants = [...battle.side1.split(" / "), ...battle.side2.split(" / ")];
                      const battleLabel =
                        battle.format === "Multi-MC"
                          ? allParticipants.map(getArchiveMcName).join(" vs ")
                          : `${battle.side1} vs ${battle.side2}`;
                      const battleSides =
                        battle.format === "Multi-MC"
                          ? allParticipants.map((name) => ({
                              participants: [
                                {
                                  name: getArchiveMcName(name),
                                  href: getArchiveMcHref(name),
                                  isWinner: winnerId === getArchiveMcId(name),
                                },
                              ],
                            }))
                          : [battle.side1, battle.side2].map((side) => ({
                              separator: "/",
                              participants: side.split(" / ").map((name) => ({
                                name: getArchiveMcName(name),
                                href: getArchiveMcHref(name),
                                isWinner: isDraw || winnerId === getArchiveMcId(name),
                              })),
                            }));
                      const battleSuffix = /rematch/i.test(battle.round) ? "(Rematch)" : undefined;

                      return (
                        <BattleArchiveRow key={`${slug}-${index}`} href={battleHref}>
                          <BattleEpisodeCell
                            label={index + 1}
                            href={battleHref}
                            ariaLabel={`View ${battleLabel}`}
                          />
                          <BattleMatchupCell>
                            <BattleSides
                              sides={battleSides}
                              battleHref={battleHref}
                              vsAriaLabel={`View ${battleLabel}`}
                              suffix={battleSuffix}
                            />
                          </BattleMatchupCell>
                          <BattleDateCell
                            label={battle.releaseDate ? formatBattleDate(battle.releaseDate) : edition.year || "\u2014"}
                            dateTime={battle.releaseDate || undefined}
                            title={battle.releaseDate ? "YouTube publication date" : "Event year"}
                          />
                          <BattleViewsCell label={battle.views ? formatViewCount(battle.views) : "\u2014"} />
                          <BattleStatusCell status={isArchived ? "Archived" : "Catalogued"} />
                        </BattleArchiveRow>
                      );
                    })}
                  </BattleArchiveTable>
                </LeagueEventSection>
              ))}
          </div>
        </section>
      ))}
    </LeagueArchiveLayout>
  );
}
