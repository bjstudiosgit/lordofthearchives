import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { getArchiveMcHref } from "../../../data/archiveMcProfiles";
import { urbanRoostersBattles, urbanRoostersName, urbanRoostersPath } from "../../../data/urbanRoosters";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return urbanRoostersBattles.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const battle = urbanRoostersBattles.find((entry) => entry.id === id);
  if (!battle) notFound();
  return {
    title: battle.title + " | " + urbanRoostersName,
    alternates: { canonical: "https://www.lordofthearchives.co.uk" + battle.href },
  };
}

export default async function UrbanRoostersBattlePage({ params }: Props) {
  const { id } = await params;
  const battle = urbanRoostersBattles.find((entry) => entry.id === id);
  if (!battle) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 pb-24 pt-28 text-white sm:px-6 md:pt-32">
      <Link href={urbanRoostersPath} className="text-sm text-zinc-400 hover:text-brand">Back to {urbanRoostersName}</Link>
      <h1 className="my-8 font-display text-4xl uppercase italic sm:text-6xl">{battle.title}</h1>
      {battle.videoUrl ? (
        <iframe className="aspect-video w-full rounded-2xl border border-white/10" title={battle.title}
          src={"https://www.youtube-nocookie.com/embed/" + battle.id} allowFullScreen />
      ) : (
        <a href={battle.audioUrl} className="inline-block rounded-xl border border-white/10 px-5 py-3 text-brand">Listen to the battle</a>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {battle.sides.map((side, index) => (
          <Fragment key={index}>
            {index > 0 && <span className="text-zinc-400">VS</span>}
            {side.map((name, position) => (
              <Fragment key={name}>
                {position > 0 && <span className="text-zinc-400">&amp;</span>}
                <Link href={getArchiveMcHref(name)} className="text-brand hover:underline">{name}</Link>
              </Fragment>
            ))}
          </Fragment>
        ))}
      </div>
    </main>
  );
}
