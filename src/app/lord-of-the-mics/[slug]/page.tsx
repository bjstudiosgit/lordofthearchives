import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Play, Trophy } from "lucide-react";
import YouTubeFacade from "../../../components/YouTubeFacade";
import ShareBattleButton from "../../../components/ShareBattleButton";
import { lordOfTheMicsBattles } from "../../../data/lordOfTheMics";
import { getArchiveMcHref, getArchiveMcId } from "../../../data/archiveMcProfiles";
import { formatBattleDate } from "../../../data/battleDates";
import { getCreditPersonByName } from "../../../data/credits";
import { formatViewCount } from "../../../data/viewCounts";

const SITE_URL = "https://www.lordofthearchives.co.uk";

const serializeStructuredData = (value: object) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return lordOfTheMicsBattles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const battle = lordOfTheMicsBattles.find((item) => item.slug === slug);
  if (!battle) return { title: "Battle not found" };
  const battleUrl = `${SITE_URL}/lord-of-the-mics/${slug}`;
  const videoId = battle.videoUrl ? new URL(battle.videoUrl).searchParams.get("v") : null;
  const title = `${battle.title} | ${battle.customEp} | Lord of the Mics`;
  const description = battle.clashSummary
    ? `Clash summary, performance analysis, technical highlights and archived bars for ${battle.title} from ${battle.customEp} of Lord of the Mics.`
    : `${battle.title} from ${battle.customEp}. Battle recording, MC profiles and archive details.`;
  const thumbnailUrl = videoId
    ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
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

export default async function LordOfTheMicsBattlePage({ params }: Props) {
  const { slug } = await params;
  const battle = lordOfTheMicsBattles.find((item) => item.slug === slug);
  if (!battle) notFound();

  const videoId = battle.videoUrl ? new URL(battle.videoUrl).searchParams.get("v") : null;
  const date = battle.date?.endsWith("-01-01")
    ? battle.date.slice(0, 4)
    : battle.date
      ? formatBattleDate(battle.date)
      : "Not recorded";
  const seriesBattles = lordOfTheMicsBattles.filter((item) => item.season === battle.season);
  const index = seriesBattles.findIndex((item) => item.slug === slug);
  const previous = seriesBattles[index - 1];
  const next = seriesBattles[index + 1];

  const hasArchiveData = Boolean(battle.clashSummary?.trim());
  const mc1Id = getArchiveMcId(battle.mc1);
  const mc2Id = getArchiveMcId(battle.mc2);
  const effectiveWinner = battle.communityVerdict?.winner ?? battle.winner;
  const isDraw = effectiveWinner?.toLowerCase() === "draw";
  const winnerId =
    effectiveWinner && effectiveWinner !== "unknown" && !isDraw
      ? getArchiveMcId(effectiveWinner)
      : null;
  const mc1Won = Boolean(winnerId && winnerId === mc1Id);
  const mc2Won = Boolean(winnerId && winnerId === mc2Id);

  const resultSubtitle = battle.communityVerdict
    ? "Community Verdict"
    : isDraw
      ? battle.resultSource === "lota"
        ? "LOTA Editorial Draw"
        : "Draw"
      : winnerId
        ? battle.resultSource === "lota"
          ? "LOTA Editorial Verdict"
          : "Official Decision"
        : "Result Not Recorded";

  const performerOrderIndex = (name: string) => {
    const id = getArchiveMcId(name);
    if (id === mc1Id) return 0;
    if (id === mc2Id) return 1;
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

  const hostCredit = battle.host ? getCreditPersonByName(battle.host) : undefined;

  const battleUrl = `${SITE_URL}/lord-of-the-mics/${slug}`;
  const recordingDate = battle.videoUploadDate ?? battle.date;
  const uploadDate = recordingDate ? `${recordingDate}T12:00:00Z` : undefined;
  const videoUploadDate = battle.videoUploadDate
    ? formatBattleDate(battle.videoUploadDate)
    : undefined;

  const videoStructuredData =
    videoId && uploadDate
      ? {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: `${battle.title} Rap Battle`,
          description: `${battle.title} from ${battle.customEp}. Battle recording, MC profiles and archive details.`,
          thumbnailUrl: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
          uploadDate,
          contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
          embedUrl: `https://www.youtube.com/embed/${videoId}`,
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
        name: "Lord of the Mics",
        item: `${SITE_URL}/lord-of-the-mics`,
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
          href="/lord-of-the-mics"
          aria-label="Back to Lord of the Mics"
          className="mb-12 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors hover:text-brand"
        >
          <ArrowLeft size={16} /> Back to Lord of the Mics
        </Link>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-12 lg:col-span-2">
            {/* Battle Header */}
            <div className="text-center">
              <h1 className="mb-8 font-display text-5xl uppercase italic leading-tight md:text-7xl">
                {battle.mc1} <span className="text-brand">VS</span> {battle.mc2}
              </h1>

              <div className="group relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
                {videoId ? (
                  <YouTubeFacade
                    videoId={videoId}
                    title={`${battle.title} — ${battle.customEp}`}
                    useStandardEmbed
                  />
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
                      <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
                        {battle.statusNote}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {battle.statusNote === "Full DVD upload" && (
                <p className="mt-4 text-sm text-zinc-400">
                  This recording contains the full DVD, including this clash.
                </p>
              )}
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

                {/* MC1 Result */}
                <div
                  className={`relative overflow-hidden rounded-2xl border p-6 text-center md:p-8 ${
                    mc1Won
                      ? "border-brand bg-brand/5 ring-2 ring-brand ring-offset-4 ring-offset-zinc-950"
                      : "border-white/5 bg-zinc-900/30"
                  }`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    {mc1Won && (
                      <>
                        <Trophy size={22} className="shrink-0 text-brand" aria-hidden="true" />
                        <span className="sr-only">
                          {battle.communityVerdict
                            ? "Community winner: "
                            : battle.resultSource === "lota"
                              ? "LOTA winner: "
                              : "Winner: "}
                        </span>
                      </>
                    )}
                    <Link
                      href={getArchiveMcHref(battle.mc1)}
                      className="inline-block font-display text-2xl uppercase italic transition-colors hover:text-brand md:text-3xl"
                    >
                      {battle.mc1}
                    </Link>
                  </div>
                </div>

                {/* MC2 Result */}
                <div
                  className={`relative overflow-hidden rounded-2xl border p-6 text-center md:p-8 ${
                    mc2Won
                      ? "border-brand bg-brand/5 ring-2 ring-brand ring-offset-4 ring-offset-zinc-950"
                      : "border-white/5 bg-zinc-900/30"
                  }`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    {mc2Won && (
                      <>
                        <Trophy size={22} className="shrink-0 text-brand" aria-hidden="true" />
                        <span className="sr-only">
                          {battle.communityVerdict
                            ? "Community winner: "
                            : battle.resultSource === "lota"
                              ? "LOTA winner: "
                              : "Winner: "}
                        </span>
                      </>
                    )}
                    <Link
                      href={getArchiveMcHref(battle.mc2)}
                      className="inline-block font-display text-2xl uppercase italic transition-colors hover:text-brand md:text-3xl"
                    >
                      {battle.mc2}
                    </Link>
                  </div>
                </div>
              </div>

              {battle.communityVerdict?.summary && (
                <p className="mt-6 text-left text-sm font-light leading-relaxed text-zinc-300">
                  {battle.communityVerdict.summary}
                </p>
              )}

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
                  <span className="text-right font-bold text-zinc-100">{date}</span>
                </div>
                {videoUploadDate && (
                  <div className="flex items-center justify-between border-b border-white/5 py-3">
                    <span className="text-xs uppercase tracking-widest text-zinc-400">
                      YouTube Upload
                    </span>
                    <span className="text-right font-bold text-zinc-100">{videoUploadDate}</span>
                  </div>
                )}
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Views</span>
                  <span className="font-bold text-zinc-100">
                    {battle.views ? formatViewCount(battle.views) : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 py-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400">League</span>
                  <span className="text-right font-bold text-brand">
                    Lord of the Mics · {battle.customEp}
                  </span>
                </div>
                {battle.statusNote && (
                  <div className="flex items-center justify-between border-b border-white/5 py-3">
                    <span className="text-xs uppercase tracking-widest text-zinc-400">
                      Recording
                    </span>
                    <span className="text-right font-bold text-zinc-100">{battle.statusNote}</span>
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
              </div>
              <ShareBattleButton title={`${battle.title} | ${battle.customEp} | Lord of the Mics`} />
            </div>
          </div>
        </div>

        {seriesBattles.length > 1 && (
          <nav aria-label="Other battles in this series" className="mt-12 grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/lord-of-the-mics/${previous.slug}`}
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
                href={`/lord-of-the-mics/${next.slug}`}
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
