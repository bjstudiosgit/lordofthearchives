import BattleDetailClient from "../../battle/[slug]/BattleDetailClient";
import { notFound } from "next/navigation";
import { dontFlopBattles, getDontFlopClashData } from "../../../data/dontFlop";
import { getArchiveMcId } from "../../../data/archiveMcProfiles";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return dontFlopBattles.map(b => ({ slug: b.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const b = dontFlopBattles.find(b => b.slug === slug);
  const clashData = getDontFlopClashData(slug);
  return {
    title: b ? `${b.title} | Don't Flop Rap Battle` : "Battle not found",
    description: b && clashData?.clashSummary
      ? `Clash summary, performance analysis, and notable bars for ${b.title} on Don't Flop.`
      : undefined,
    alternates: { canonical: `https://www.lordofthearchives.co.uk/dont-flop/${slug}` },
  };
}
export default async function BattlePage({ params }: Props) {
  const { slug } = await params;
  const b = dontFlopBattles.find(b => b.slug === slug);
  if (!b) notFound();
  const clashData = getDontFlopClashData(slug);
  const resolvedWinner =
    clashData?.winner && !["unknown", "draw", "tbd", "cancelled"].includes(clashData.winner.toLowerCase())
      ? getArchiveMcId(clashData.winner)
      : (clashData?.winner ?? "unknown");

  return <BattleDetailClient slug={slug} teamNames={[b.mc1, b.mc2]} battleOverride={{
    id: b.id, slug: b.slug, title: b.title,
    mc1: getArchiveMcId(b.sides[0][0]), mc2: getArchiveMcId(b.sides[1][0]),
    mc3: b.sides[0][1] ? getArchiveMcId(b.sides[0][1]) : undefined,
    mc4: b.sides[1][1] ? getArchiveMcId(b.sides[1][1]) : undefined,
    date: clashData?.date ?? b.date, videoUrl: b.videoUrl, views: b.views,
    theme: "dont-flop",
    season: clashData?.season ?? "Don't Flop",
    ...clashData,
    winner: resolvedWinner,
    archiveStatus: clashData?.archiveStatus ?? "in-progress",
    statusNote: clashData?.statusNote ?? "Result not verified",
  }} />;
}
