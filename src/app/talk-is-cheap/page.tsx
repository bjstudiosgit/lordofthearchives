import Image from "next/image";
import { getArchiveMcHref, getArchiveMcId } from "../../data/archiveMcProfiles";
import { getTalkIsCheapBattleSlug, getTalkIsCheapClashData, talkIsCheapSeries } from "../../data/talkIsCheap";
import { formatBattleDate } from "../../data/battleDates";
import talkIsCheapViews from "../../data/talkIsCheapViews.json";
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

const videoViews: Record<string, number> = talkIsCheapViews;
const archiveSections = [...new Set(talkIsCheapSeries.map((series) => series.name))].map((name) => {
  const events = talkIsCheapSeries.filter((series) => series.name === name);
  return {
    ...events[0],
    eventVenues: [...new Set(events.map((event) => event.venue))].join(" / "),
    battles: events.flatMap((event) => event.battles.map(([mc1, mc2, videoId]) => [mc1, mc2, videoId, event.date])),
  };
});

const eventSections = [
  {
    name: "Clash of the Titans",
    eventVenues: "Impossible Nightclub, Manchester",
    battles: [["Trappy", "Zen", "", "2027-01-29"]],
  },
  ...archiveSections,
];

interface EventFlyerConfig {
  src: string;
  alt: string;
  width: number;
  height: number;
  ariaLabel?: string;
  sizes?: string;
  caption?: string;
}

const eventFlyers: Record<string, EventFlyerConfig> = {
  "Clash of the Titans": {
    src: "/assets/events/talk-is-cheap-clash-of-the-titans.webp",
    alt: "View the full Clash of the Titans flyer for Trappy vs Zen",
    width: 415,
    height: 739,
  },
  "Proving Grounds Pt. 2": {
    src: "/assets/events/talk-is-cheap-proving-grounds-part-2.webp",
    alt: "Proving Grounds flyer for 12 September 2026 at Made In Brum Studio in Birmingham",
    width: 940,
    height: 1258,
    ariaLabel: "View the full Proving Grounds Part 2 flyer",
    sizes: "240px",
  },
  "Proving Grounds": {
    src: "/assets/events/talk-is-cheap-proving-grounds-leeds.webp",
    alt: "Proving Grounds flyer for 22 August 2026 at ULTRA in Leeds",
    width: 940,
    height: 1316,
    ariaLabel: "View the full Proving Grounds Leeds flyer",
    sizes: "240px",
  },
  Resurgence: {
    src: "/assets/events/talk-is-cheap-resurgence.webp",
    alt: "View the full Resurgence flyer for Talk Is Cheap on 23 November 2024",
    width: 1024,
    height: 1024,
  },
  Inception: {
    src: "/assets/events/talk-is-cheap-inception.webp",
    alt: "View the full Inception flyer for Talk Is Cheap on 28 March 2026",
    width: 720,
    height: 1080,
  },
  Initiation: {
    src: "/assets/events/talk-is-cheap-initiation-original.webp",
    alt: "Original Initiation flyer advertising 22 June at Eiger Studios, Leeds",
    width: 1000,
    height: 1417,
    ariaLabel: "View the full Initiation flyer",
    sizes: "240px",
    caption: "Original flyer for 22 June at Eiger Studios",
  },
  "Verbal Warning": {
    src: "/assets/events/talk-is-cheap-verbal-warning-line-up.webp",
    alt: "Full Verbal Warning line-up poster for Belgrave Music Hall, Leeds",
    width: 1448,
    height: 2048,
    ariaLabel: "View the full Verbal Warning flyer",
    sizes: "240px",
  },
  "The Chosen Pt. 1": {
    src: "/assets/events/talk-is-cheap-the-chosen-pt-1.webp",
    alt: "The Chosen Part 1 flyer for 7 November 2026 at Made In Brum Studio",
    width: 940,
    height: 1175,
    ariaLabel: "View the full flyer for The Chosen Part 1",
    sizes: "240px",
  },
};

export const metadata = {
  title: "Talk Is Cheap Battle Catalog | New Wave UK Grime Clashes",
  description: "Explore Talk Is Cheap (TIC) UK battle rap archives. Watch rapid-fire grime clashes, emerging new-generation spitters, and official YouTube match releases.",
  alternates: { canonical: "https://www.lordofthearchives.co.uk/talk-is-cheap" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Talk Is Cheap Battle Catalog | Lord of the Archives",
    description: "A first catalog of Talk Is Cheap grime clashes with links to the league's original video uploads.",
    url: "https://www.lordofthearchives.co.uk/talk-is-cheap",
    siteName: "Lord of the Archives",
    type: "website",
    images: [
      {
        url: "https://www.lordofthearchives.co.uk/hero-archives-emblem.png",
        width: 1200,
        height: 630,
        alt: "Talk Is Cheap Battle Catalog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Talk Is Cheap Battle Catalog | Lord of the Archives",
    description: "A first catalog of Talk Is Cheap grime clashes with links to the league's original video uploads.",
    images: ["https://www.lordofthearchives.co.uk/hero-archives-emblem.png"],
  },
};

const collectionStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Talk Is Cheap Battle Catalog",
  description: "A first catalog of Talk Is Cheap grime clashes with links to the league's original video uploads.",
  url: "https://www.lordofthearchives.co.uk/talk-is-cheap",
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
      name: "Talk Is Cheap",
      item: "https://www.lordofthearchives.co.uk/talk-is-cheap",
    },
  ],
};

export default function TalkIsCheapPage() {
  return (
    <LeagueArchiveLayout structuredData={[collectionStructuredData, breadcrumbStructuredData]}>
      <LeagueHeader
        logoSrc="/assets/leagues/talk-is-cheap-logo.png"
        logoWidth={480}
        logoHeight={300}
        title="Talk Is Cheap"
        description={
          <>
            Talk Is Cheap began in Leeds in 2019, bringing established names and hungry newcomers into the same room. Its early Initiation card at Eiger Music Studios included Dialect vs Tali alongside a full slate of emerging battlers. Dialect and Strika helped give those first events their voice, while artists such as Zen became part of the league&apos;s early story. After a hiatus, Talk Is Cheap returned to Leeds in 2024 with Dialect hosting at Freedom Mills: four grime clashes, cameras catching the crowd, and an open mic for anyone ready to step up. The newer live-event era has continued to make space for fresh faces, with Fangol and Hunter among those involved.
          </>
        }
      />

      {eventSections.map((series) => {
        const flyer = eventFlyers[series.name];
        const eventNote =
          "note" in series && series.note && !series.note.startsWith("Research identifies")
            ? series.note
            : undefined;

        return (
          <LeagueEventSection
            key={series.name}
            id={series.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            title={series.name}
            venue={series.eventVenues}
            headerRight={eventNote ? <span className="text-zinc-500">{eventNote}</span> : undefined}
            aside={
              flyer ? (
                <figure className="w-full max-w-60">
                  <a
                    href={flyer.src}
                    className="block overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                    aria-label={flyer.ariaLabel}
                  >
                    <Image
                      src={flyer.src}
                      alt={flyer.alt}
                      width={flyer.width}
                      height={flyer.height}
                      sizes={flyer.sizes ?? "240px"}
                      className="aspect-[4/5] w-full bg-zinc-950 object-contain"
                    />
                  </a>
                  {flyer.caption && (
                    <figcaption className="mt-2 text-xs text-zinc-400">{flyer.caption}</figcaption>
                  )}
                </figure>
              ) : undefined
            }
          >
            <BattleArchiveTable>
              {series.battles.map(([mc1, mc2, videoId, date], index) => {
                const slug = getTalkIsCheapBattleSlug(mc1, mc2);
                const clashData = getTalkIsCheapClashData(slug);
                const winnerId = clashData?.winner ? getArchiveMcId(clashData.winner) : undefined;
                const isArchived =
                  clashData?.archiveStatus !== "in-progress" && Boolean(clashData?.clashSummary?.trim());
                const battleHref = `/talk-is-cheap/${slug}`;
                const statusLabel = isArchived
                  ? "Archived"
                  : videoId
                    ? "Catalogued"
                    : "Upcoming";

                return (
                  <BattleArchiveRow key={slug} href={battleHref}>
                    <BattleEpisodeCell
                      label={index + 1}
                      href={battleHref}
                      ariaLabel={`${videoId ? "Watch" : "View"} ${mc1} vs ${mc2}`}
                    />
                    <BattleMatchupCell>
                      <BattleSides
                        sides={[
                          {
                            participants: [
                              {
                                name: mc1,
                                href: getArchiveMcHref(mc1),
                                isWinner: winnerId === getArchiveMcId(mc1),
                              },
                            ],
                          },
                          {
                            participants: [
                              {
                                name: mc2,
                                href: getArchiveMcHref(mc2),
                                isWinner: winnerId === getArchiveMcId(mc2),
                              },
                            ],
                          },
                        ]}
                        battleHref={battleHref}
                        vsAriaLabel={`${videoId ? "Watch" : "View"} ${mc1} vs ${mc2}`}
                      />
                    </BattleMatchupCell>
                    <BattleDateCell
                      label={formatBattleDate(date)}
                      dateTime={date || undefined}
                      title="Event date"
                    />
                    <BattleViewsCell
                      label={formatViewCount(videoViews[videoId], "\u2014")}
                      ariaLabel={
                        videoViews[videoId] === undefined
                          ? "Views unavailable"
                          : `${videoViews[videoId].toLocaleString("en-GB")} views`
                      }
                    />
                    <BattleStatusCell status={statusLabel} />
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
