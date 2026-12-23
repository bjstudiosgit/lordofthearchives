import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { ArrowLeft, ArrowRight, Clock, Headphones, Play, Trophy } from "lucide-react";
import YouTubeFacade from "../../../components/YouTubeFacade";
import ShareBattleButton from "../../../components/ShareBattleButton";
import { getArchiveMcHref, getArchiveMcId } from "../../../data/archiveMcProfiles";
import { formatBattleDate } from "../../../data/battleDates";
import { getCreditPersonByName } from "../../../data/credits";
import { formatViewCount } from "../../../data/viewCounts";
import { urbanRoostersBattles, urbanRoostersName, urbanRoostersPath } from "../../../data/urbanRoosters";

const SITE_URL = "https://www.lordofthearchives.co.uk";

const serializeStructuredData = (value: object) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

const sortedBattles = [...urbanRoostersBattles].sort((a, b) =>
  b.releaseDate.localeCompare(a.releaseDate),
);

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return urbanRoostersBattles.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const battle = urbanRoostersBattles.find((entry) => entry.id === id);
  if (!battle) return { title: "Battle not found" };

  const battleUrl = `${SITE_URL}${battle.href}`;
  const title = `${battle.title} | ${urbanRoostersName}`;
  const description = battle.clashSummary
    ? `Clash summary, performance analysis, technical highlights and archived bars for ${battle.title} on ${urbanRoostersName}.`
    : `${battle.title} from ${urbanRoostersName}. Battle recording, MC profiles and archive details.`;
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

export default async function UrbanRoostersBattlePage({ params }: Props) {
  const { id } = await params;
  const battle = urbanRoostersBattles.find((entry) => entry.id === id);
  if (!battle) notFound();

  const [leftSide, rightSide] = battle.sides;
  const leftLabel = leftSide.join(" & ");
  const rightLabel = rightSide.join(" & ");
  const isTeamBattle = leftSide.length > 1 || rightSide.length > 1;

  const hasArchiveData = Boolean(battle.clashSummary?.trim());
  const isDraw = Boolean(battle.winner?.toLowerCase().includes("draw"));
  const winnerNormalized =
    battle.winner && battle.winner !== "unknown" && !isDraw
      ? battle.winner.toLowerCase()
      : null;

  const sideMatchesWinner = (side: string[], sideLabel: string) => {
    if (!winnerNormalized) return false;
    if (sideLabel.toLowerCase() === winnerNormalized) return true;
    if (side.length === 1 && getArchiveMcId(side[0]) === getArchiveMcId(battle.winner!)) {
      return true;
    }
    return false;
  };

  const leftWon = isDraw || sideMatchesWinner(leftSide, leftLabel);
  const rightWon = isDraw || sideMatchesWinner(rightSide, rightLabel);

  const resultSubtitle = isDraw
    ? "Official Draw"
    : winnerNormalized
      ? battle.resultSource === "lota"
        ? "LOTA Editorial Verdict"
        : battle.judges && battle.judges.length > 0
          ? "Official Judges' Decision"
          : "Official Crowd Decision"
      : "Result Not Recorded";

  const performerOrderIndex = (name: string) => {
    const normalized = name.toLowerCase();
    if (normalized === leftLabel.toLowerCase()) return 0;
    if (normalized === rightLabel.toLowerCase()) return 1;
    const mcId = getArchiveMcId(name);
    if (leftSide.some((member) => getArchiveMcId(member) === mcId)) return 0;
    if (rightSide.some((member) => getArchiveMcId(member) === mcId)) return 1;
    return 2;
  };

  const orderedPerformanceAnalysis = battle.performanceAnalysis
    ? [...battle.performanceAnalysis].sort(
        (a, b) => performerOrderIndex(a.performer) - performerOrderIndex(b.performer),
      )
    : undefined;

  const barsByPerformer = battle.notableBars?.reduce<
    Record<string, NonNullable<typeof battle.notableBars>>
  >((acc, bar) => {
    const key = bar.performer || "General";
    if (!acc[key]) acc[key] = [];
    acc[key].push(bar);
    return acc;
  }, {});

  const orderedBarEntries = barsByPerformer
    ? Object.entries(barsByPerformer).sort(
        ([a], [b]) => performerOrderIndex(a) - performerOrderIndex(b),
      )
    : undefined;

  const index = sortedBattles.findIndex((entry) => entry.id === id);
  const previous = sortedBattles[index - 1];
  const next = sortedBattles[index + 1];

  const hostCredit = battle.host ? getCreditPersonByName(battle.host) : undefined;
  const djCredit = battle.dj ? getCreditPersonByName(battle.dj) : undefined;

  const battleUrl = `${SITE_URL}${battle.href}`;
  const dateDisplay = battle.releaseDate ? formatBattleDate(battle.releaseDate) : "Not recorded";
  const uploadDate = battle.releaseDate ? `${battle.releaseDate}T12:00:00Z` : undefined;

  const videoStructuredData =
    battle.videoId && uploadDate
      ? {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: `${battle.title} | ${urbanRoostersName}`,
          description: `${battle.title} on ${urbanRoostersName}.`,
          thumbnailUrl: `https://img.youtube.com/vi/${battle.videoId}/maxresdefault.jpg`,
          uploadDate,
          contentUrl: battle.videoUrl,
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
        name: urbanRoostersName,
        item: `${SITE_URL}${urbanRoostersPath}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: battle.title,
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
          href={urbanRoostersPath}
          aria-label={`Back to ${urbanRoostersName}`}
          className="mb-12 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors hover:text-brand"
        >
          <ArrowLeft size={16} /> Back to {urbanRoostersName}
        </Link>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-12 lg:col-span-2">
            {/* Battle Header */}
            <div className="text-center">
              <h1
                className={`mb-8 font-display uppercase italic leading-tight ${
                  isTeamBattle ? "text-3xl md:text-5xl" : "text-5xl md:text-7xl"
                }`}
              >
                {leftLabel} <span className="text-brand">VS</span> {rightLabel}
              </h1>

              <div className="group relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
                {battle.videoId ? (
                  <YouTubeFacade
                    videoId={battle.videoId}
                    title={`${battle.title} — ${urbanRoostersName}`}
                  />
                ) : battle.audioUrl ? (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-zinc-900">
                    <img
                      src="/hero-archives-emblem.png"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover opacity-15 grayscale"
                    />
                    <div className="relative z-10 p-8 text-center">
                      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-brand/20 bg-brand/10 text-brand">
                        <Headphones size={32} />
                      </div>
                      <h2 className="mb-3 font-display text-3xl uppercase italic text-white">
                        Audio Release
                      </h2>
                      <a
                        href={battle.audioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-6 py-3 text-xs font-bold uppercase tracking-widest text-brand transition-colors hover:bg-brand hover:text-black"
                      >
                        Listen to the Battle
                      </a>
                    </div>
                  </div>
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
                    </div>
                  </div>
                )}
              </div>
            </div>

            {!hasArchiveData && (
              <section className="rounded-3xl border border-brand/20 bg-brand/5 p-8 text-center">
                <Clock size={28} className="mx-auto mb-4 text-brand" />
                <h2 className="font-display text-2xl uppercase italic text-white">
                  Archive in progress
                </h2>
                <p className="mt-2 text-sm uppercase tracking-widest text-zinc-400">
                  Battle summary and analysis are not available yet.
                </p>
              </section>
            )}

            {/* Battle Result */}
            <section className="rounded-3xl border border-white/5 bg-zinc-900/50 p-8">
              <div className="mb-8 text-center">
                <h2 className="font-display text-2xl uppercase italic text-white">Battle Result</h2>
                <p className="mt-2 text-sm uppercase tracking-widest text-zinc-400">
                  {resultSubtitle}
                </p>
              </div>

              <div className="relative grid grid-cols-2 gap-4 md:gap-8">
                <div className="absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-zinc-950 font-display italic text-zinc-400">
                  VS
                </div>

                {/* Left Side Result */}
                <div
                  className={`relative overflow-hidden rounded-2xl border p-6 text-center md:p-8 ${
                    leftWon
                      ? "border-brand bg-brand/5 ring-2 ring-brand ring-offset-4 ring-offset-zinc-950"
                      : "border-white/5 bg-zinc-900/30"
                  }`}
                >
                  <div className="relative z-10 flex flex-wrap items-center justify-center gap-2">
                    {leftWon && <Trophy size={22} className="shrink-0 text-brand" aria-hidden="true" />}
                    {leftSide.map((name, idx) => (
                      <Fragment key={name}>
                        {idx > 0 && <span className="font-display text-lg text-zinc-500">&amp;</span>}
                        <Link
                          href={getArchiveMcHref(name)}
                          className={`inline-block font-display uppercase italic transition-colors hover:text-brand ${
                            isTeamBattle ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
                          }`}
                        >
                          {name}
                        </Link>
                      </Fragment>
                    ))}
                  </div>
                </div>

                {/* Right Side Result */}
                <div
                  className={`relative overflow-hidden rounded-2xl border p-6 text-center md:p-8 ${
                    rightWon
                      ? "border-brand bg-brand/5 ring-2 ring-brand ring-offset-4 ring-offset-zinc-950"
                      : "border-white/5 bg-zinc-900/30"
                  }`}
                >
                  <div className="relative z-10 flex flex-wrap items-center justify-center gap-2">
                    {rightWon && <Trophy size={22} className="shrink-0 text-brand" aria-hidden="true" />}
                    {rightSide.map((name, idx) => (
                      <Fragment key={name}>
                        {idx > 0 && <span className="font-display text-lg text-zinc-500">&amp;</span>}
                        <Link
                          href={getArchiveMcHref(name)}
                          className={`inline-block font-display uppercase italic transition-colors hover:text-brand ${
                            isTeamBattle ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
                          }`}
                        >
                          {name}
                        </Link>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {hasArchiveData && battle.clashSummary && (
                <div className="mt-10 border-t border-white/10 pt-8 text-left">
                  <h3 className="mb-4 font-display text-xl uppercase italic text-white">
                    Clash Summary
                  </h3>
                  <div className="space-y-4">
                    {battle.clashSummary.split(/\n\n+/).map((paragraph, i) => (
                      <p key={i} className="font-light leading-relaxed text-zinc-300">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {hasArchiveData &&
                orderedPerformanceAnalysis &&
                orderedPerformanceAnalysis.length > 0 && (
                  <div className="mt-10 border-t border-white/10 pt-8 text-left">
                    <h3 className="mb-6 font-display text-xl uppercase italic text-white">
                      Performance Analysis
                    </h3>
                    <div className="grid gap-6 md:grid-cols-2">
                      {orderedPerformanceAnalysis.map((analysis) => (
                        <article
                          key={analysis.performer}
                          className="rounded-2xl border border-white/5 bg-zinc-950/50 p-6"
                        >
                          <h4 className="mb-4 font-display text-lg uppercase italic text-brand">
                            {analysis.performer}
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
                          className="rounded-2xl border border-white/5 bg-zinc-950/50 p-6"
                        >
                          <h4 className="mb-4 font-display text-lg uppercase italic text-brand">
                            {analysis.performer}
                          </h4>
                          <div className="space-y-4">
                            {(analysis.keyTechnicalHighlights ?? []).map((highlight) => (
                              <div key={highlight.title} className="border-l-2 border-brand/60 pl-4">
                                <p className="mb-1 font-bold text-white">{highlight.title}</p>
                                <p className="font-light leading-relaxed text-zinc-300">
                                  {highlight.description}
                                </p>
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
                        className="rounded-2xl border border-white/5 bg-zinc-950/50 p-6"
                      >
                        <h4 className="mb-5 font-display text-lg uppercase italic text-brand">
                          {performer}
                        </h4>
                        <div className="space-y-5">
                          {bars.map((item, idx) => (
                            <div key={`${performer}-${idx}`} className="border-l-2 border-brand/60 pl-4">
                              {item.theme && (
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand/80">
                                  {item.theme}
                                </p>
                              )}
                              <p className="italic leading-relaxed text-white">
                                &ldquo;{item.bar}&rdquo;
                              </p>
                              {item.explanation && (
                                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                                  {item.explanation}
                                </p>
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
                    <h3 className="mb-6 font-display text-xl uppercase italic text-white">
                      Clash Highlights
                    </h3>
                    <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-6">
                      <ul className="list-inside list-disc space-y-3 font-light leading-relaxed text-zinc-300">
                        {[...(battle.coolMoments ?? []), ...(battle.oddMoments ?? [])].map(
                          (moment, idx) => (
                            <li key={idx} className="pl-2 marker:text-brand">
                              {moment}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>
                )}

              {hasArchiveData && battle.postBattleContext && (
                <div className="mt-10 border-t border-white/10 pt-8 text-left">
                  <h3 className="mb-6 font-display text-xl uppercase italic text-white">
                    Post-Battle Context
                  </h3>
                  <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-6">
                    <p className="whitespace-pre-wrap font-light leading-relaxed text-zinc-300">
                      {battle.postBattleContext}
                    </p>
                  </div>
                </div>
              )}

              {hasArchiveData && battle.judgementSummary && (
                <div className="mt-10 border-t border-white/10 pt-8 text-left">
                  <h3 className="mb-6 font-display text-xl uppercase italic text-white">
                    Judgement Summary
                  </h3>
                  <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-6">
                    <p className="mb-3 font-bold text-brand">{battle.judgementSummary.verdict}</p>
                    <p className="font-light leading-relaxed text-zinc-300">
                      {battle.judgementSummary.summary}
                    </p>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="rounded-3xl border border-white/5 bg-zinc-900/50 p-8">
              <h3 className="mb-6 font-display text-xl uppercase italic text-white">Battle Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Date</span>
                  <span className="text-right font-bold text-zinc-100">{dateDisplay}</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Views</span>
                  <span className="font-bold text-zinc-100">
                    {battle.views ? formatViewCount(battle.views) : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">League</span>
                  <span className="text-right font-bold text-brand">{urbanRoostersName}</span>
                </div>
                {battle.series && (
                  <div className="flex items-center justify-between border-b border-white/5 py-3">
                    <span className="text-xs uppercase tracking-widest text-zinc-400">Series</span>
                    <span className="text-right font-bold text-zinc-100">{battle.series}</span>
                  </div>
                )}
                {battle.format && (
                  <div className="flex items-center justify-between border-b border-white/5 py-3">
                    <span className="text-xs uppercase tracking-widest text-zinc-400">Format</span>
                    <span className="text-right font-bold text-zinc-100">{battle.format}</span>
                  </div>
                )}
                {battle.score && (
                  <div className="flex items-center justify-between border-b border-white/5 py-3">
                    <span className="text-xs uppercase tracking-widest text-zinc-400">Decision</span>
                    <span className="text-right font-bold text-zinc-100">{battle.score}</span>
                  </div>
                )}
                {battle.host && (
                  <div className="border-b border-white/5 py-3">
                    <span className="mb-2 block text-xs uppercase tracking-widest text-zinc-400">
                      Host
                    </span>
                    {hostCredit ? (
                      <Link
                        href={`/hosts-judges#${hostCredit.slug}`}
                        className="font-bold text-zinc-100 transition-colors hover:text-brand"
                      >
                        {battle.host}
                      </Link>
                    ) : (
                      <span className="font-bold text-zinc-100">{battle.host}</span>
                    )}
                  </div>
                )}
                {battle.dj && (
                  <div className="border-b border-white/5 py-3">
                    <span className="mb-2 block text-xs uppercase tracking-widest text-zinc-400">
                      DJ
                    </span>
                    {djCredit ? (
                      <Link
                        href={`/hosts-judges#${djCredit.slug}`}
                        className="font-bold text-zinc-100 transition-colors hover:text-brand"
                      >
                        {battle.dj}
                      </Link>
                    ) : (
                      <span className="font-bold text-zinc-100">{battle.dj}</span>
                    )}
                  </div>
                )}
                {battle.judges && battle.judges.length > 0 && (
                  <div className="border-b border-white/5 py-3">
                    <span className="mb-2 block text-xs uppercase tracking-widest text-zinc-400">
                      Judges
                    </span>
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
              <ShareBattleButton title={`${battle.title} | ${urbanRoostersName}`} />
            </div>
          </div>
        </div>

        {sortedBattles.length > 1 && (
          <nav aria-label="Other Urban Roosters UK battles" className="mt-12 grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                href={previous.href}
                className="rounded-2xl border border-white/10 p-5 transition-colors hover:border-brand/40"
              >
                <span className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-500">
                  <ArrowLeft size={14} /> Previous battle
                </span>
                <span className="font-display text-lg uppercase italic text-zinc-200">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link
                href={next.href}
                className="rounded-2xl border border-white/10 p-5 text-right transition-colors hover:border-brand/40"
              >
                <span className="mb-2 flex items-center justify-end gap-2 text-xs uppercase tracking-widest text-zinc-500">
                  Next battle <ArrowRight size={14} />
                </span>
                <span className="font-display text-lg uppercase italic text-zinc-200">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </main>
  );
}
