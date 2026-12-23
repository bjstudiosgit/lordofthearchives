import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Play, Trophy } from "lucide-react";
import YouTubeFacade from "../../../components/YouTubeFacade";
import ShareBattleButton from "../../../components/ShareBattleButton";
import { formatBattleDate } from "../../../data/battleDates";
import { getCreditPersonByName } from "../../../data/credits";
import { formatViewCount } from "../../../data/viewCounts";
import { prizefighterBattles, prizefighterBattleRedirects } from "../../../data/prizefighter";
import { allProfileMcs, getArchiveMcId, getArchiveMcName } from "../../../data/archiveMcProfiles";

const SITE_URL = "https://www.lordofthearchives.co.uk";

const serializeStructuredData = (value: object) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

const displaySide = (side: string) => side.split(" / ").map(getArchiveMcName).join(" / ");
const getBattleDisplaySides = (battle: { side1: string; side2: string; format: string }) =>
  battle.format === "Multi-MC"
    ? [...battle.side1.split(" / "), ...battle.side2.split(" / ")].map(getArchiveMcName)
    : [displaySide(battle.side1), displaySide(battle.side2)];
const formatPrizefighterBattleTitle = (battle: { side1: string; side2: string; format: string }) =>
  getBattleDisplaySides(battle).join(" vs ");

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...prizefighterBattles.map(({ slug }) => ({ slug })),
    ...Object.keys(prizefighterBattleRedirects).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const battle = prizefighterBattles.find((item) => item.slug === slug);
  if (!battle) return { title: "Battle not found" };
  const battleUrl = `${SITE_URL}/prizefighter/${slug}`;
  const battleTitle = formatPrizefighterBattleTitle(battle);
  const title = `${battleTitle} | Ozone Prizefighter`;
  const description = battle.clashSummary
    ? `Clash summary, performance analysis, technical highlights and archived bars for ${battleTitle} in ${battle.era} Prizefighter ${battle.edition}${battle.year ? ` (${battle.year})` : ""}.`
    : `${battleTitle} — ${battle.era} ${battle.edition}${battle.year ? ` (${battle.year})` : ""}. ${battle.round}, ${battle.format}.`;
  const thumbnailUrl = battle.videoId
    ? `https://img.youtube.com/vi/${battle.videoId}/maxresdefault.jpg`
    : `${SITE_URL}/hero-archives-emblem.png`;

  return {
    title,
    description,
    robots: { index: Boolean(battle.clashSummary?.trim()), follow: true },
    alternates: { canonical: battleUrl },
    openGraph: {
      title,
      description,
      url: battleUrl,
      type: "video.other",
      images: [
        {
          url: thumbnailUrl,
          width: 1280,
          height: 720,
          alt: `${title} Thumbnail`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [thumbnailUrl],
    },
  };
}

export default async function PrizefighterBattlePage({ params }: Props) {
  const { slug } = await params;
  if (prizefighterBattleRedirects[slug]) permanentRedirect(`/prizefighter/${prizefighterBattleRedirects[slug]}`);
  const battle = prizefighterBattles.find((item) => item.slug === slug);
  if (!battle) notFound();

  const editionBattles = prizefighterBattles.filter(
    (item) => item.era === battle.era && item.edition === battle.edition && item.year === battle.year,
  );
  const index = editionBattles.findIndex((item) => item.slug === slug);
  const previous = editionBattles[index - 1];
  const next = editionBattles[index + 1];

  const winnerId = battle.winner ? getArchiveMcId(battle.winner) : undefined;
  const hasArchiveData = Boolean(battle.clashSummary?.trim());
  const allBattleMcs = [...battle.side1.split(" / "), ...battle.side2.split(" / ")];

  const getPerformerSortIndex = (performer: string) => {
    const performerId = getArchiveMcId(performer);
    const matchIndex = allBattleMcs.findIndex((name) => getArchiveMcId(name) === performerId);
    return matchIndex === -1 ? 999 : matchIndex;
  };

  const orderedPerformanceAnalysis = battle.performanceAnalysis
    ? [...battle.performanceAnalysis].sort(
        (a, b) => getPerformerSortIndex(a.performer) - getPerformerSortIndex(b.performer),
      )
    : undefined;

  const notableBarsByPerformer = battle.notableBars?.reduce<
    Record<string, NonNullable<typeof battle.notableBars>>
  >((groups, item) => {
    const performer = getArchiveMcName(item.performer || "Notable Bars");
    groups[performer] = groups[performer] || [];
    groups[performer].push(item);
    return groups;
  }, {});

  const orderedBarEntries = notableBarsByPerformer
    ? Object.entries(notableBarsByPerformer).sort(
        ([perfA], [perfB]) => getPerformerSortIndex(perfA) - getPerformerSortIndex(perfB),
      )
    : undefined;

  const isDraw = Boolean(battle.winner?.toLowerCase().includes("draw"));
  const side1Won =
    battle.format === "1v1" && (isDraw || Boolean(winnerId && winnerId === getArchiveMcId(battle.side1)));
  const side2Won =
    battle.format === "1v1" && (isDraw || Boolean(winnerId && winnerId === getArchiveMcId(battle.side2)));
  const side1Profile = battle.format === "1v1"
    ? allProfileMcs.find((mc) => mc.id === getArchiveMcId(battle.side1))
    : undefined;
  const side2Profile = battle.format === "1v1"
    ? allProfileMcs.find((mc) => mc.id === getArchiveMcId(battle.side2))
    : undefined;

  const hostDisplay = battle.host || (battle.era === "Ozone" ? "Ozone Media" : "DJ Big Mikee");
  const hostCredit = getCreditPersonByName(hostDisplay);

  const resultSubtitle =
    isDraw
      ? battle.winner
      : battle.resultSource === "lota"
        ? "LOTA Result"
        : battle.judgementSummary?.verdict.toLowerCase().includes("crowd")
          ? "Official Crowd Decision"
          : battle.winner
            ? "Official Judges' Decision"
            : "Awaiting Decision";

  const battleUrl = `${SITE_URL}/prizefighter/${slug}`;
  const displaySides = getBattleDisplaySides(battle);
  const battleTitle = displaySides.join(" vs ");
  const description = battle.clashSummary
    ? `Clash summary, performance analysis, technical highlights and archived bars for ${battleTitle} in ${battle.era} Prizefighter ${battle.edition}${battle.year ? ` (${battle.year})` : ""}.`
    : `${battleTitle} — ${battle.era} ${battle.edition}${battle.year ? ` (${battle.year})` : ""}. ${battle.round}, ${battle.format}.`;
  const uploadDate = battle.releaseDate
    ? `${battle.releaseDate}T12:00:00Z`
    : battle.year
      ? `${battle.year.slice(0, 4)}-01-01T12:00:00Z`
      : undefined;

  const videoStructuredData =
    battle.videoId && uploadDate
      ? {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: `${battleTitle} Rap Battle`,
          description,
          thumbnailUrl: `https://img.youtube.com/vi/${battle.videoId}/maxresdefault.jpg`,
          uploadDate,
          contentUrl: `https://www.youtube.com/watch?v=${battle.videoId}`,
          embedUrl: `https://www.youtube.com/embed/${battle.videoId}`,
        }
      : null;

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
        name: "Ozone Prizefighter",
        item: `${SITE_URL}/prizefighter`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: battleTitle,
        item: battleUrl,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-zinc-950 pb-24 pt-32 text-white">
      {videoStructuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeStructuredData(videoStructuredData),
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(breadcrumbStructuredData),
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/prizefighter#${battle.era.toLowerCase()}`}
          aria-label="Back to Prizefighter"
          className="mb-12 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors hover:text-brand"
        >
          <ArrowLeft size={16} /> Back to Prizefighter
        </Link>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-12 lg:col-span-2">
            {/* Battle Header */}
            <div className="text-center">
              <h1 className="mb-8 font-display text-3xl sm:text-5xl uppercase italic leading-[1.08] pr-1 md:text-7xl">
                {displaySides.map((name, sideIndex) => (
                  <Fragment key={`${name}-${sideIndex}`}>
                    {sideIndex > 0 && <> <span className="text-brand">VS</span> </>}
                    {name}
                  </Fragment>
                ))}
              </h1>

              <div className="group relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
                {battle.videoId ? (
                  <YouTubeFacade videoId={battle.videoId} title={`${battleTitle} — Prizefighter`} />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-zinc-900">
                    <img
                      src="/hero-archives-emblem.png"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover opacity-15 grayscale"
                    />
                    <div className="relative z-10 p-8 text-center">
                      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-brand/20 bg-brand/10 text-brand">
                        <Play size={32} className="ml-1" />
                      </div>
                      <h2 className="mb-2 font-display text-3xl uppercase italic text-white">
                        Video Currently Unavailable
                      </h2>
                      <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">{battle.footage}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {!hasArchiveData && (
              <section className="rounded-3xl border border-brand/20 bg-brand/5 p-8 text-center">
                <Clock size={28} className="mx-auto mb-4 text-brand" />
                <h2 className="font-display text-2xl uppercase italic text-white">Archive in progress</h2>
                <p className="mt-2 text-sm uppercase tracking-widest text-zinc-400">
                  Battle summary and analysis are not available yet.
                </p>
              </section>
            )}

            {/* Battle Result */}
            <section className="rounded-3xl border border-white/5 bg-zinc-900/50 p-4 sm:p-8">
              <div className="mb-8 text-center">
                <h2 className="font-display text-2xl uppercase italic text-white">Battle Result</h2>
                <p className="mt-2 text-sm uppercase tracking-widest text-zinc-400">{resultSubtitle}</p>
              </div>

              {battle.format === "1v1" ? (
                <div className="relative grid grid-cols-2 gap-4 md:gap-8">
                  <div className="absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-zinc-950 font-display italic text-zinc-400">
                    VS
                  </div>

                  {/* MC1 Result */}
                  <div
                    className={`relative overflow-hidden rounded-2xl border p-4 text-center sm:p-6 md:p-8 ${
                      side1Won
                        ? "border-brand bg-brand/5 ring-2 ring-brand ring-offset-4 ring-offset-zinc-950"
                        : "border-white/5 bg-zinc-900/30"
                    }`}
                  >
                    <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                      {side1Won && <Trophy size={18} className="shrink-0 text-brand sm:h-[22px] sm:w-[22px]" />}
                      {side1Profile ? (
                        <Link
                          href={`/mc/${side1Profile.slug}`}
                          className="inline-block font-display text-lg uppercase italic transition-colors hover:text-brand sm:text-2xl md:text-3xl"
                        >
                          {displaySide(battle.side1)}
                        </Link>
                      ) : (
                        <span className="font-display text-lg uppercase italic sm:text-2xl md:text-3xl">
                          {displaySide(battle.side1)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* MC2 Result */}
                  <div
                    className={`relative overflow-hidden rounded-2xl border p-4 text-center sm:p-6 md:p-8 ${
                      side2Won
                        ? "border-brand bg-brand/5 ring-2 ring-brand ring-offset-4 ring-offset-zinc-950"
                        : "border-white/5 bg-zinc-900/30"
                    }`}
                  >
                    <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                      {side2Won && <Trophy size={18} className="shrink-0 text-brand sm:h-[22px] sm:w-[22px]" />}
                      {side2Profile ? (
                        <Link
                          href={`/mc/${side2Profile.slug}`}
                          className="inline-block font-display text-lg uppercase italic transition-colors hover:text-brand sm:text-2xl md:text-3xl"
                        >
                          {displaySide(battle.side2)}
                        </Link>
                      ) : (
                        <span className="font-display text-lg uppercase italic sm:text-2xl md:text-3xl">
                          {displaySide(battle.side2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {allBattleMcs.map((name) => {
                    const mc = allProfileMcs.find((item) => item.id === getArchiveMcId(name));
                    const isWinner = Boolean(winnerId && winnerId === getArchiveMcId(name));
                    return (
                      <div
                        key={name}
                        className={`relative overflow-hidden rounded-2xl border p-6 text-center ${
                          isWinner
                            ? "border-brand bg-brand/5 ring-2 ring-brand ring-offset-4 ring-offset-zinc-950"
                            : "border-white/5 bg-zinc-900/30"
                        }`}
                      >
                        <div className="relative z-10 flex items-center justify-center gap-2.5">
                          {isWinner && <Trophy size={20} className="shrink-0 text-brand" />}
                          {mc ? (
                            <Link
                              href={`/mc/${mc.slug}`}
                              className="inline-block font-display text-2xl uppercase italic transition-colors hover:text-brand"
                            >
                              {getArchiveMcName(name)}
                            </Link>
                          ) : (
                            <span className="font-display text-2xl uppercase italic">
                              {getArchiveMcName(name)}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {hasArchiveData && battle.clashSummary && (
                <div className="mt-10 border-t border-white/10 pt-8 text-left">
                  <h3 className="mb-4 font-display text-xl uppercase italic text-white">Clash Summary</h3>
                  <div className="space-y-4">
                    {battle.clashSummary.split(/\n\n+/).map((paragraph, i) => (
                      <p key={i} className="font-light leading-relaxed text-zinc-300">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {hasArchiveData && orderedPerformanceAnalysis && orderedPerformanceAnalysis.length > 0 && (
                <div className="mt-10 border-t border-white/10 pt-8 text-left">
                  <h3 className="mb-6 font-display text-xl uppercase italic text-white">Performance Analysis</h3>
                  <div className="grid gap-6 md:grid-cols-2">
                    {orderedPerformanceAnalysis.map((analysis) => (
                      <article
                        key={analysis.performer}
                        className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6"
                      >
                        <h4 className="mb-4 font-display text-lg uppercase italic text-brand">
                          {getArchiveMcName(analysis.performer)}
                        </h4>
                        {analysis.overview.split(/\n\n+/).map((paragraph, i) => (
                          <p key={i} className="mb-4 font-light leading-relaxed text-zinc-300">
                            {paragraph}
                          </p>
                        ))}
                        {analysis.lyricalThemes && (
                          <p className="font-light leading-relaxed text-zinc-300">
                            <span className="font-bold text-white">Lyrical Themes: </span>
                            {analysis.lyricalThemes}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {hasArchiveData &&
                orderedPerformanceAnalysis &&
                orderedPerformanceAnalysis.some(
                  (a) => a.keyTechnicalHighlights && a.keyTechnicalHighlights.length > 0,
                ) && (
                  <div className="mt-10 border-t border-white/10 pt-8 text-left">
                    <h3 className="mb-6 font-display text-xl uppercase italic text-white">
                      Key Technical Highlights
                    </h3>
                    <div className="grid gap-6 md:grid-cols-2">
                      {orderedPerformanceAnalysis.map((analysis) => (
                        <div
                          key={analysis.performer}
                          className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6"
                        >
                          <h4 className="mb-4 font-display text-lg uppercase italic text-brand">
                            {getArchiveMcName(analysis.performer)}
                          </h4>
                          <div className="space-y-4">
                            {(analysis.keyTechnicalHighlights ?? []).map((highlight) => (
                              <div key={highlight.title} className="border-l-2 border-brand/60 pl-4">
                                <p className="mb-1 font-bold text-white">{highlight.title}</p>
                                <p className="font-light leading-relaxed text-zinc-300">{highlight.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {hasArchiveData && orderedBarEntries && orderedBarEntries.length > 0 && (
                <div className="mt-10 border-t border-white/10 pt-8 text-left">
                  <h3 className="mb-6 font-display text-xl uppercase italic text-white">
                    Archived Bars &amp; Breakdown
                  </h3>
                  <div className="grid gap-6 md:grid-cols-2">
                    {orderedBarEntries.map(([performer, bars]) => (
                      <article
                        key={performer}
                        className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6"
                      >
                        <h4 className="mb-5 font-display text-lg uppercase italic text-brand">{performer}</h4>
                        <div className="space-y-5">
                          {bars.map((item, idx) => (
                            <div key={`${performer}-${idx}`} className="border-l-2 border-brand/60 pl-4">
                              {item.theme && (
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand/80">
                                  {item.theme}
                                </p>
                              )}
                              <p className="italic leading-relaxed text-white">&ldquo;{item.bar}&rdquo;</p>
                              {item.explanation && (
                                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.explanation}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {hasArchiveData &&
                ((battle.coolMoments && battle.coolMoments.length > 0) ||
                  (battle.oddMoments && battle.oddMoments.length > 0)) && (
                  <div className="mt-10 border-t border-white/10 pt-8 text-left">
                    <h3 className="mb-6 font-display text-xl uppercase italic text-white">Clash Highlights</h3>
                    <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6">
                      <ul className="list-inside list-disc space-y-3 font-light leading-relaxed text-zinc-300">
                        {[...(battle.coolMoments ?? []), ...(battle.oddMoments ?? [])].map((moment, idx) => (
                          <li key={idx} className="pl-2 marker:text-brand">
                            {moment}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

              {hasArchiveData && battle.postBattleContext && (
                <div className="mt-10 border-t border-white/10 pt-8 text-left">
                  <h3 className="mb-6 font-display text-xl uppercase italic text-white">Post-Battle Context</h3>
                  <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6">
                    <p className="whitespace-pre-wrap font-light leading-relaxed text-zinc-300">
                      {battle.postBattleContext}
                    </p>
                  </div>
                </div>
              )}

              {hasArchiveData && battle.judgementSummary && (
                <div className="mt-10 border-t border-white/10 pt-8 text-left">
                  <h3 className="mb-6 font-display text-xl uppercase italic text-white">Judgement Summary</h3>
                  <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6">
                    <p className="mb-3 font-bold text-brand">{battle.judgementSummary.verdict}</p>
                    <p className="font-light leading-relaxed text-zinc-300">{battle.judgementSummary.summary}</p>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="rounded-3xl border border-white/5 bg-zinc-900/50 p-5 sm:p-8">
              <h3 className="mb-6 font-display text-xl uppercase italic text-white">Battle Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Date</span>
                  <span className="text-right font-bold text-zinc-100">
                    {battle.releaseDate
                      ? `${formatBattleDate(battle.releaseDate)} · YouTube upload`
                      : battle.year || "Not recorded"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Views</span>
                  <span className="font-bold text-zinc-100">
                    {battle.views ? formatViewCount(battle.views) : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">League</span>
                  <span className="text-right font-bold text-brand">
                    {battle.era === "Ozone" ? `Ozone ${battle.edition}` : battle.edition}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Round</span>
                  <span className="font-bold text-zinc-100">{battle.round}</span>
                </div>
                <div className="border-b border-white/5 py-3">
                  <span className="mb-2 block text-xs uppercase tracking-widest text-zinc-400">Host</span>
                  {hostCredit ? (
                    <Link
                      href={`/hosts-judges#${hostCredit.slug}`}
                      className="font-bold text-zinc-100 transition-colors hover:text-brand"
                    >
                      {hostDisplay}
                    </Link>
                  ) : (
                    <span className="font-bold text-zinc-100">{hostDisplay}</span>
                  )}
                </div>
                {battle.judges && battle.judges.length > 0 && (
                  <div className="border-b border-white/5 py-3">
                    <span className="mb-2 block text-xs uppercase tracking-widest text-zinc-400">Judges</span>
                    <div className="space-y-1">
                      {battle.judges.map((judge) => {
                        const judgeCredit = getCreditPersonByName(judge);
                        return judgeCredit ? (
                          <Link
                            key={judge}
                            href={`/hosts-judges#${judgeCredit.slug}`}
                            className="block font-bold text-zinc-100 transition-colors hover:text-brand"
                          >
                            {judge}
                          </Link>
                        ) : (
                          <span key={judge} className="block font-bold text-zinc-100">
                            {judge}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
              <ShareBattleButton title={`${battleTitle} | Ozone Prizefighter`} />
            </div>
          </div>
        </div>

        {editionBattles.length > 1 && (
          <nav aria-label="Other battles in this edition" className="mt-12 grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/prizefighter/${previous.slug}`}
                className="rounded-2xl border border-white/10 p-5 transition-colors hover:border-brand/40"
              >
                <span className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-500">
                  <ArrowLeft size={14} /> Previous battle
                </span>
                <span className="font-display text-lg uppercase italic text-zinc-200">
                  {formatPrizefighterBattleTitle(previous)}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link
                href={`/prizefighter/${next.slug}`}
                className="rounded-2xl border border-white/10 p-5 text-right transition-colors hover:border-brand/40"
              >
                <span className="mb-2 flex items-center justify-end gap-2 text-xs uppercase tracking-widest text-zinc-500">
                  Next battle <ArrowRight size={14} />
                </span>
                <span className="font-display text-lg uppercase italic text-zinc-200">
                  {formatPrizefighterBattleTitle(next)}
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </main>
  );
}
