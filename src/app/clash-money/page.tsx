import { formatBattleDate } from "../../data/battleDates";
import { getArchiveMcName } from "../../data/archiveMcProfiles";
import { clashMoneyBattles, getClashMoneyClashData, getClashMoneyMcHref, getClashMoneyMcId } from "../../data/clashMoney";
import archiveVideoViews from "../../data/archiveVideoViews.json";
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
  LeagueArchiveLayout,
  LeagueEventSection,
  LeagueHeader,
} from "../../components/league";

const SITE_URL = "https://www.lordofthearchives.co.uk";

export const metadata = {
  title: "Clash Money Rap Battle Archive | M1 Motorway Wars & 2v2s",
  description:
    "Explore 110 Clash Money battles from the 2015–2016 M1 corridor era. Watch iconic 2v2 wars, The Trials proving ground clashes, and northern lyricist showcases.",
  alternates: { canonical: `${SITE_URL}/clash-money` },
  openGraph: {
    title: "Clash Money Rap Battle Archive | Lord of the Archives",
    description:
      "Explore 110 Clash Money battles (67 Main, 43 Trials) from 2015–2016, with clash recordings, MC profiles and verified event dates.",
    url: `${SITE_URL}/clash-money`,
    siteName: "Lord of the Archives",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/hero-archives-emblem.png`,
        width: 1200,
        height: 630,
        alt: "Clash Money Rap Battle Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clash Money Rap Battle Archive | Lord of the Archives",
    description:
      "Explore 110 Clash Money battles (67 Main, 43 Trials) from 2015–2016, with clash recordings, MC profiles and verified event dates.",
    images: [`${SITE_URL}/hero-archives-emblem.png`],
  },
};

const collectionStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Clash Money Rap Battle Archive",
  description:
    "Explore 110 Clash Money battles (67 Main, 43 Trials) from 2015–2016, with clash recordings, MC profiles and verified event dates.",
  url: `${SITE_URL}/clash-money`,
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
      name: "Clash Money",
      item: `${SITE_URL}/clash-money`,
    },
  ],
};

export default function ClashMoneyPage() {
  const mainBattles = clashMoneyBattles.filter((b) => b.series === "Main");
  const trialsBattles = clashMoneyBattles.filter((b) => b.series === "Trials");

  const sections = [
    {
      id: "main",
      title: "Main Stage Battles",
      battles: mainBattles,
      description:
        "Headline 1v1 and 2v2 clashes featuring Blizzard, Dialect, Bru-C, Unanymous, Oshea, P-Solja, Ty Healy and more.",
    },
    {
      id: "trials",
      title: "Clash Money Trials",
      battles: trialsBattles,
      description:
        "Development division showcasing emerging clash MCs and trial tier matchups from 2015 to 2016.",
    },
  ];

  return (
    <LeagueArchiveLayout structuredData={[collectionStructuredData, breadcrumbStructuredData]}>
      <LeagueHeader
        logoSrc="/assets/leagues/clash-money-logo.png"
        logoWidth={240}
        logoHeight={240}
        title={
          <>
            Clash <span className="text-brand">Money</span>
          </>
        }
        description={
          <>
            Explore the recovered catalog of 110 Clash Money battles across the Main stage and Trials series (2015–2016), featuring original YouTube recordings, linked MC profiles and verified event dates.
          </>
        }
      />

      {sections.map((section) => (
        <LeagueEventSection
          key={section.id}
          id={section.id}
          title={
            <>
              {section.title} <span className="text-zinc-400 font-normal">({section.battles.length})</span>
            </>
          }
          subtitle={section.description}
        >
          <BattleArchiveTable>
            {section.battles.map((battle, index) => {
              const battleHref = `/clash-money/${battle.slug}`;
              const clashData = getClashMoneyClashData(battle.slug);
              const hasArchiveData = Boolean(clashData?.clashSummary?.trim());
              const winnerId = clashData?.winner ? getClashMoneyMcId(clashData.winner) : undefined;
              const views = (archiveVideoViews as Record<string, number>)[battle.videoId];

              return (
                <BattleArchiveRow key={battle.id} href={battleHref}>
                  <BattleEpisodeCell
                    label={index + 1}
                    href={battleHref}
                    ariaLabel={`View ${battle.mc1} vs ${battle.mc2}`}
                  />
                  <BattleMatchupCell>
                    <BattleSides
                      sides={[battle.mc1, battle.mc2].map((side) => {
                        const parts = side.split(" & ");
                        const sideIds = parts.map(getClashMoneyMcId);
                        return {
                          isWinner: Boolean(winnerId && sideIds.includes(winnerId)),
                          participants: parts.map((part) => ({
                            name: getArchiveMcName(part),
                            href: getClashMoneyMcHref(part),
                          })),
                        };
                      })}
                      battleHref={battleHref}
                      vsAriaLabel={`View ${battle.mc1} vs ${battle.mc2}`}
                    />
                  </BattleMatchupCell>
                  <BattleDateCell
                    label={formatBattleDate(battle.releaseDate)}
                    dateTime={battle.releaseDate || undefined}
                    title="YouTube release date"
                  />
                  <BattleViewsCell
                    label={views ? formatViewCount(views) : "\u2014"}
                    ariaLabel={views ? `${formatViewCount(views)} views` : "Views unavailable"}
                  />
                  <BattleStatusCell status={hasArchiveData ? "Archived" : "Catalogued"} />
                </BattleArchiveRow>
              );
            })}
          </BattleArchiveTable>
        </LeagueEventSection>
      ))}
    </LeagueArchiveLayout>
  );
}
