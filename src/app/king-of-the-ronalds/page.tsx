import { Info } from "lucide-react";
import { formatBattleDate } from "../../data/battleDates";
import { getArchiveMcHref, getArchiveMcName } from "../../data/archiveMcProfiles";
import { kingOfTheRonaldsBattles } from "../../data/kingOfTheRonalds";
import {
  BattleArchiveRow,
  BattleArchiveTable,
  BattleDateCell,
  BattleEpisodeCell,
  BattleMatchupCell,
  BattleMetaCell,
  BattleSides,
  BattleStatusCell,
  LeagueArchiveLayout,
  LeagueEventSection,
  LeagueHeader,
  type LeagueTableColumn,
} from "../../components/league";

const SITE_URL = "https://www.lordofthearchives.co.uk";

export const metadata = {
  title: "King of the Ronalds Battle Archive | KOTR Clashes & Videos",
  description:
    "Explore 271 unfiltered King of the Ronalds (KOTR) battles from 2014–2020 featuring Bowski, Micky Worthless, Hulk, Pedro, Oshea, Tony D and the KOTR roster.",
  alternates: { canonical: `${SITE_URL}/king-of-the-ronalds` },
  openGraph: {
    title: "King of the Ronalds Battle Archive | KOTR Clashes & Videos",
    description:
      "Explore 271 unfiltered King of the Ronalds (KOTR) battles from 2014–2020 featuring Bowski, Micky Worthless, Hulk, Pedro, Oshea, Tony D and the KOTR roster.",
    url: `${SITE_URL}/king-of-the-ronalds`,
    siteName: "Lord of the Archives",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/hero-archives-emblem.png`,
        width: 1200,
        height: 630,
        alt: "King of the Ronalds Rap Battle Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "King of the Ronalds Battle Archive | KOTR Clashes & Videos",
    description:
      "Explore 271 unfiltered King of the Ronalds (KOTR) battles from 2014–2020 featuring Bowski, Micky Worthless, Hulk, Pedro, Oshea, Tony D and the KOTR roster.",
    images: [`${SITE_URL}/hero-archives-emblem.png`],
  },
};

const collectionStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "King of the Ronalds Rap Battle Archive",
  description:
    "Explore 271 King of the Ronalds (KOTR) battles from 2014–2020 featuring Bowski, Micky Worthless, Hulk, Pedro, Oshea, Tony D, Kinell and Mac Sherry.",
  url: `${SITE_URL}/king-of-the-ronalds`,
  isPartOf: {
    "@type": "WebSite",
    name: "Lord of the Archives",
    url: SITE_URL,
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
      item: `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "King of the Ronalds",
      item: `${SITE_URL}/king-of-the-ronalds`,
    },
  ],
};

const kotrColumns: LeagueTableColumn[] = [
  { key: "ep", label: "Ep" },
  { key: "battle", label: "Battle" },
  { key: "event", label: "Event / Series", hideBelow: "lg" },
  { key: "date", label: "Date", hideBelow: "md" },
  { key: "status", label: "Status", align: "right-mobile-left-desktop" },
];

export default function KingOfTheRonaldsPage() {
  const battles = kingOfTheRonaldsBattles;

  return (
    <LeagueArchiveLayout structuredData={[collectionStructuredData, breadcrumbStructuredData]}>
      <LeagueHeader
        logoSrc="/assets/leagues/king-of-the-ronalds-logo.png"
        logoWidth={240}
        logoHeight={240}
        title={
          <>
            King of the <span className="text-brand">Ronalds</span>
          </>
        }
        description={
          <>
            King of the Ronalds (KOTR) remains one of the most culturally iconic and uncompromising underground institutions in British battle rap history. Founded in 2014 by Bowski and Micky Worthless in the cramped, beer-soaked cellar of The Old Red Lion Pub in Islington, North London, KOTR offered a radical, satirical counter-balance to mainstream battle leagues. Operating without censorship or commercial restrictions, the platform became legendary for pitch-black British comedy, explosive personal grudge matches, and unforgettable character performances from cult icons including Hulk, Pedro, Oshea, Tony D, Kinell, Bard, and Mac Sherry. Across 271 cataloged clashes spanning 2014 through 2020, this definitive archive indexes verified matchup outcomes, historical event dates, and surviving video clashes.
          </>
        }
      />

      <div className="mb-8 rounded-2xl border border-white/10 bg-zinc-900/30 p-4 sm:p-5 text-xs sm:text-sm text-zinc-400">
        <div className="flex items-start gap-3">
          <Info size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-zinc-200">Historical Index:</strong> Matchup records and release dates are sourced from verified Rap Verdict and VerseTracker battle registers. YouTube video IDs are linked where recovered, with further video links added as full channel exports complete.
          </p>
        </div>
      </div>

      <LeagueEventSection
        id="clashes"
        title={
          <>
            All Clashes <span className="text-zinc-400 font-normal">({battles.length})</span>
          </>
        }
        headerRight="Chronological archive from 2014 to 2020"
      >
        <BattleArchiveTable columns={kotrColumns}>
          {battles.map((battle, index) => {
            const hasVideo = Boolean(battle.videoId);
            const battleHref = `/king-of-the-ronalds/${battle.slug}`;

            return (
              <BattleArchiveRow key={battle.id} href={battleHref}>
                <BattleEpisodeCell
                  label={index + 1}
                  href={battleHref}
                  ariaLabel={`View ${battle.mc1} vs ${battle.mc2}`}
                />
                <BattleMatchupCell>
                  <BattleSides
                    sides={[battle.mc1, battle.mc2].map((side) => ({
                      participants: side.split(" & ").map((part) => ({
                        name: getArchiveMcName(part),
                        href: getArchiveMcHref(part),
                      })),
                    }))}
                    battleHref={battleHref}
                    vsAriaLabel={`View ${battle.mc1} vs ${battle.mc2}`}
                  />
                </BattleMatchupCell>
                <BattleMetaCell value={battle.event} hideBelow="lg" />
                <BattleDateCell
                  label={formatBattleDate(battle.releaseDate)}
                  dateTime={battle.releaseDate || undefined}
                  title="Recorded release date"
                />
                <BattleStatusCell status={hasVideo ? "Archived" : "Catalogued"} />
              </BattleArchiveRow>
            );
          })}
        </BattleArchiveTable>
      </LeagueEventSection>
    </LeagueArchiveLayout>
  );
}
