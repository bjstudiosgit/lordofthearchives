import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import React from "react";
import { ArrowLeft, ArrowRight, ExternalLink, ShieldCheck, Trophy } from "lucide-react";
import YouTubeFacade from "../../../components/YouTubeFacade";
import ShareBattleButton from "../../../components/ShareBattleButton";
import { formatBattleDate } from "../../../data/battleDates";
import { allProfileMcs, getArchiveMcName } from "../../../data/archiveMcProfiles";
import { clashMoneyBattles, clashMoneyRedirects, getClashMoneyBattleBySlug, getClashMoneyClashData, getClashMoneyMcHref, getClashMoneyMcId } from "../../../data/clashMoney";
import archiveVideoViews from "../../../data/archiveVideoViews.json";
import { formatViewCount } from "../../../data/viewCounts";

const SITE_URL = "https://www.lordofthearchives.co.uk";

const serializeStructuredData = (value: object) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...clashMoneyBattles.map(({ slug }) => ({ slug })),
    ...Object.keys(clashMoneyRedirects).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (clashMoneyRedirects[slug]) {
    return { alternates: { canonical: `${SITE_URL}/clash-money/${clashMoneyRedirects[slug]}` } };
  }
  const battle = getClashMoneyBattleBySlug(slug);
  if (!battle) return { title: "Battle Not Found" };

  const clashData = getClashMoneyClashData(battle.slug);
  const battleUrl = `${SITE_URL}/clash-money/${slug}`;
  const title = `${battle.mc1} vs ${battle.mc2} | Clash Money Battle`;
  const description = clashData?.clashSummary
    ? `Clash summary, performance analysis, technical highlights and archived bars for ${battle.mc1} vs ${battle.mc2} in Clash Money ${battle.series} (${formatBattleDate(battle.releaseDate)}).`
    : `Watch ${battle.mc1} vs ${battle.mc2} from Clash Money ${battle.series} (${formatBattleDate(battle.releaseDate)}). Battle recording, MC profiles and archive details.`;
  const thumbnailUrl = `https://img.youtube.com/vi/${battle.videoId}/maxresdefault.jpg`;

  return {
    title,
    description,
    robots: { index: Boolean(clashData?.clashSummary?.trim()), follow: true },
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

function McLinkGroup({ name }: { name: string }) {
  const parts = name.split(" & ");
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {parts.map((part, index) => (
        <React.Fragment key={part}>
          {index > 0 && <span className="text-zinc-500">&</span>}
          <Link
            href={getClashMoneyMcHref(part)}
            className="hover:text-brand hover:underline underline-offset-4 transition-colors font-bold"
          >
            {getArchiveMcName(part)}
          </Link>
        </React.Fragment>
      ))}
    </span>
  );
}

export default async function ClashMoneyBattlePage({ params }: Props) {
  const { slug } = await params;
  if (clashMoneyRedirects[slug]) {
    permanentRedirect(`/clash-money/${clashMoneyRedirects[slug]}`);
  }
  const battle = getClashMoneyBattleBySlug(slug);
  if (!battle) notFound();

  const seriesBattles = clashMoneyBattles.filter((b) => b.series === battle.series);
  const index = seriesBattles.findIndex((b) => b.slug === slug);
  const previous = seriesBattles[index - 1];
  const next = seriesBattles[index + 1];

  const clashData = getClashMoneyClashData(battle.slug);
  const hasArchiveData = Boolean(clashData?.clashSummary?.trim());
  const winnerId = clashData?.winner ? getClashMoneyMcId(clashData.winner) : undefined;
  const side1Ids = battle.mc1.split(" & ").map(getClashMoneyMcId);
  const side2Ids = battle.mc2.split(" & ").map(getClashMoneyMcId);
  const side1Won = Boolean(winnerId && side1Ids.includes(winnerId));
  const side2Won = Boolean(winnerId && side2Ids.includes(winnerId));
  const is1v1 = !battle.mc1.includes(" & ") && !battle.mc2.includes(" & ");
  const side1Profile = is1v1 ? allProfileMcs.find((mc) => mc.id === getClashMoneyMcId(battle.mc1)) : undefined;
  const side2Profile = is1v1 ? allProfileMcs.find((mc) => mc.id === getClashMoneyMcId(battle.mc2)) : undefined;
  const allBattleMcs = [...battle.mc1.split(" & "), ...battle.mc2.split(" & ")];

  const getPerformerSortIndex = (performer: string) => {
    const performerId = getClashMoneyMcId(performer);
    const matchIndex = allBattleMcs.findIndex((name) => getClashMoneyMcId(name) === performerId);
    return matchIndex === -1 ? 999 : matchIndex;
  };

  const orderedPerformanceAnalysis = clashData?.performanceAnalysis
    ? [...clashData.performanceAnalysis].sort(
        (a, b) => getPerformerSortIndex(a.performer) - getPerformerSortIndex(b.performer),
      )
    : undefined;

  const notableBarsByPerformer = clashData?.notableBars?.reduce<
    Record<string, NonNullable<typeof clashData.notableBars>>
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

  const resultSubtitle =
    clashData?.resultSource === "lota"
      ? "LOTA Result"
      : clashData?.winner
        ? "Official Judges' Decision"
        : "Awaiting Decision";

  const views = (archiveVideoViews as Record<string, number>)[battle.videoId];
  const battleUrl = `${SITE_URL}/clash-money/${slug}`;
  const battleTitle = `${battle.mc1} vs ${battle.mc2}`;
  const description = clashData?.clashSummary
    ? `Clash summary, performance analysis, technical highlights and archived bars for ${battle.mc1} vs ${battle.mc2} in Clash Money ${battle.series} (${formatBattleDate(battle.releaseDate)}).`
    : `Watch ${battle.mc1} vs ${battle.mc2} from Clash Money ${battle.series} (${formatBattleDate(battle.releaseDate)}). Battle recording, MC profiles and archive details.`;

  const videoStructuredData = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${battleTitle} Rap Battle`,
    description,
    thumbnailUrl: `https://img.youtube.com/vi/${battle.videoId}/maxresdefault.jpg`,
    uploadDate: `${battle.releaseDate}T12:00:00Z`,
    contentUrl: `https://www.youtube.com/watch?v=${battle.videoId}`,
    embedUrl: `https://www.youtube.com/embed/${battle.videoId}`,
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
      {
        "@type": "ListItem",
        position: 3,
        name: battleTitle,
        item: battleUrl,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-zinc-950 pb-24 pt-32 text-white selection:bg-brand selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(videoStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(breadcrumbStructuredData),
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/clash-money#${battle.series.toLowerCase()}`}
          className="mb-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors hover:text-brand"
        >
          <ArrowLeft size={16} /> Back to Clash Money
        </Link>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Column */}
          <div className="space-y-12 lg:col-span-2">
            <div>
              <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Clash Money · {battle.series === "Main" ? "Main Stage" : "Trials"}
              </p>
              <h1 className="text-center font-display text-4xl uppercase italic leading-tight sm:text-5xl md:text-7xl">
                {battle.mc1} <span className="text-brand">VS</span> {battle.mc2}
              </h1>
              <p className="mt-4 text-center text-sm text-zinc-400 md:text-base">
                Uploaded {formatBattleDate(battle.releaseDate)}
                {battle.eventDate && ` · Event held ${formatBattleDate(battle.eventDate)}`}
              </p>

              {/* YouTube Video Embed */}
              <section aria-label="Battle recording" className="relative mt-8 aspect-video overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl">
                <YouTubeFacade videoId={battle.videoId} title={`${battleTitle} — Clash Money`} />
              </section>
            </div>

            {(hasArchiveData || clashData?.winner) && (
              <section className="rounded-3xl border border-white/5 bg-zinc-900/50 p-4 sm:p-8">
                <div className="mb-8 text-center">
                  <h2 className="font-display text-2xl uppercase italic text-white">Battle Result</h2>
                  <p className="mt-2 text-sm uppercase tracking-widest text-zinc-400">{resultSubtitle}</p>
                </div>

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
                          {getArchiveMcName(battle.mc1)}
                        </Link>
                      ) : (
                        <span className="font-display text-lg uppercase italic sm:text-2xl md:text-3xl">
                          {battle.mc1}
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
                          {getArchiveMcName(battle.mc2)}
                        </Link>
                      ) : (
                        <span className="font-display text-lg uppercase italic sm:text-2xl md:text-3xl">
                          {battle.mc2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {hasArchiveData && clashData?.clashSummary && (
                  <div className="mt-10 border-t border-white/10 pt-8 text-left">
                    <h3 className="mb-4 font-display text-xl uppercase italic text-white">Clash Summary</h3>
                    <div className="space-y-4">
                      {clashData.clashSummary.split(/\n\n+/).map((paragraph, i) => (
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
                  ((clashData?.coolMoments && clashData.coolMoments.length > 0) ||
                    (clashData?.oddMoments && clashData.oddMoments.length > 0)) && (
                    <div className="mt-10 border-t border-white/10 pt-8 text-left">
                      <h3 className="mb-6 font-display text-xl uppercase italic text-white">Clash Highlights</h3>
                      <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6">
                        <ul className="list-inside list-disc space-y-3 font-light leading-relaxed text-zinc-300">
                          {[...(clashData?.coolMoments ?? []), ...(clashData?.oddMoments ?? [])].map((moment, idx) => (
                            <li key={idx} className="pl-2 marker:text-brand">
                              {moment}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                {hasArchiveData && clashData?.postBattleContext && (
                  <div className="mt-10 border-t border-white/10 pt-8 text-left">
                    <h3 className="mb-6 font-display text-xl uppercase italic text-white">Post-Battle Context</h3>
                    <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6">
                      <p className="whitespace-pre-wrap font-light leading-relaxed text-zinc-300">
                        {clashData.postBattleContext}
                      </p>
                    </div>
                  </div>
                )}

                {clashData?.judgementSummary && (
                  <div className="mt-10 border-t border-white/10 pt-8 text-left">
                    <h3 className="mb-6 font-display text-xl uppercase italic text-white">Judgement Summary</h3>
                    <div className="rounded-2xl border border-white/5 bg-zinc-950/50 p-4 sm:p-6">
                      <p className="mb-3 font-bold text-brand">{clashData.judgementSummary.verdict}</p>
                      <p className="font-light leading-relaxed text-zinc-300">{clashData.judgementSummary.summary}</p>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Navigation Between Battles */}
            <nav aria-label="Adjacent battles" className="flex items-center justify-between border-t border-white/10 pt-6">
              {previous ? (
                <Link
                  href={`/clash-money/${previous.slug}`}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-brand"
                >
                  <ArrowLeft size={14} /> Previous: {previous.mc1} vs {previous.mc2}
                </Link>
              ) : <div />}
              {next ? (
                <Link
                  href={`/clash-money/${next.slug}`}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-brand text-right"
                >
                  Next: {next.mc1} vs {next.mc2} <ArrowRight size={14} />
                </Link>
              ) : <div />}
            </nav>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-3xl border border-white/5 bg-zinc-900/40 p-6 md:p-8">
              <h2 className="font-display text-xl uppercase italic text-white mb-6">Archive Information</h2>
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-zinc-500">League</dt>
                  <dd className="mt-1 font-semibold text-zinc-100">Clash Money</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-zinc-500">Series Division</dt>
                  <dd className="mt-1 font-semibold text-zinc-100">
                    {battle.series === "Main" ? "Main Stage Battle" : "Clash Money Trials"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-zinc-500">MC 1</dt>
                  <dd className="mt-1">
                    <McLinkGroup name={battle.mc1} />
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-zinc-500">MC 2</dt>
                  <dd className="mt-1">
                    <McLinkGroup name={battle.mc2} />
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-zinc-500">Release Date</dt>
                  <dd className="mt-1 font-semibold text-zinc-100">{formatBattleDate(battle.releaseDate)}</dd>
                </div>
                {battle.eventDate && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-zinc-500">Verified Event Date</dt>
                    <dd className="mt-1 font-semibold text-brand flex items-center gap-1.5">
                      <ShieldCheck size={14} /> {formatBattleDate(battle.eventDate)}
                    </dd>
                  </div>
                )}
                {views && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-zinc-500">Views</dt>
                    <dd className="mt-1 font-semibold text-zinc-100">{formatViewCount(views)}</dd>
                  </div>
                )}
                {clashData?.score && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-zinc-500">Decision</dt>
                    <dd className="mt-1 font-semibold text-zinc-100">{clashData.score}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs uppercase tracking-wider text-zinc-500">Status</dt>
                  <dd className={`mt-1 font-semibold ${hasArchiveData ? "text-emerald-400" : "text-brand"}`}>
                    {hasArchiveData ? "Archived" : "Catalogued"}
                  </dd>
                </div>
                {battle.sourceUrl && (
                  <div className="border-t border-white/5 pt-4">
                    <dt className="text-xs uppercase tracking-wider text-zinc-500">Source Record</dt>
                    <dd className="mt-1">
                      <a
                        href={battle.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-brand hover:underline"
                      >
                        Rap Verdict Battle Entry <ExternalLink size={12} />
                      </a>
                    </dd>
                  </div>
                )}
                {battle.verificationNote && (
                  <div className="border-t border-white/5 pt-4">
                    <dt className="text-xs uppercase tracking-wider text-zinc-500">Verification Note</dt>
                    <dd className="mt-1 text-xs text-zinc-400 leading-relaxed">{battle.verificationNote}</dd>
                  </div>
                )}
              </dl>
              <ShareBattleButton title={`${battleTitle} | Clash Money`} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
