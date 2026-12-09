import { ChevronRight, Eye } from "lucide-react";
import Link from "next/link";
import { formatViewCount } from "../data/viewCounts";

interface PeopleChampionLeader {
  id: string;
  slug: string;
  name: string;
  image?: string;
  hasImage?: boolean;
  battleCount: number;
  totalViews: number;
  averageViews: number;
  rank: number;
}

export default function PeopleChampionCarousel({ leaders }: { leaders: PeopleChampionLeader[] }) {
  return (
    <section className="relative overflow-hidden border-b border-brand/20 bg-zinc-950 py-16 sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,215,0,0.13),transparent_38%)]" />
      <div className="absolute -right-24 top-10 h-72 w-72 rounded-full border border-brand/10" />
      <div className="absolute -right-10 top-24 h-44 w-44 rounded-full border border-brand/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div>
            <h2 className="font-display text-3xl italic uppercase leading-[1.1] pr-1 text-white sm:text-5xl lg:whitespace-nowrap lg:text-[3.25rem] xl:text-6xl">
              Lord of the Archives{" "}<span className="text-brand">People&apos;s Champion</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              The People&apos;s Champion is the MC whose solo battles have been watched the most. We add up the recorded
              YouTube views from each MC&apos;s one-on-one{" "}
              <Link href="/pengame" className="text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-brand hover:decoration-brand transition-colors">PenGame</Link>
              {" "}and{" "}
              <Link href="/gzone" className="text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-brand hover:decoration-brand transition-colors">Gzone</Link>
              {" "}battles; team clashes don&apos;t count. Both MCs receive the full views for each battle. The top four are shown here, with the complete ranking in the{" "}
              <Link href="/peoples-vote" className="text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-brand hover:decoration-brand transition-colors">People&apos;s League</Link>.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {leaders.map((mc) => (
            <Link
              key={mc.id}
              href={`/mc/${mc.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl transition duration-300 hover:-translate-y-1 hover:border-brand/50"
            >
              <div className="relative h-72 sm:h-80 overflow-hidden bg-zinc-900">
                <div className="absolute inset-0 flex items-center justify-center font-display text-8xl italic text-brand/20 select-none pointer-events-none">
                  {mc.name[0]?.toUpperCase()}
                </div>
                {mc.hasImage && mc.image && (
                  <img
                    src={mc.image}
                    srcSet={
                      mc.image.toLowerCase().endsWith(".webp")
                        ? `${mc.image.replace(/\.webp$/i, "-160.webp")} 160w, ${mc.image.replace(/\.webp$/i, "-400.webp")} 400w, ${mc.image} 800w`
                        : undefined
                    }
                    sizes="(min-width: 1280px) 288px, (min-width: 640px) 50vw, 100vw"
                    alt={mc.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30" />

                <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand/40 bg-black/80 font-display text-2xl italic text-brand backdrop-blur shadow-[0_0_15px_rgba(242,125,38,0.2)]">
                  #{mc.rank}
                </div>
                <span className="absolute right-5 top-6 text-[10px] font-black uppercase tracking-[0.18em] text-brand drop-shadow">
                  {mc.rank === 1 ? "People's Champion" : `Rank #${mc.rank}`}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="mb-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-brand">
                    {mc.rank === 1 ? "Most watched solo MC" : `People's League No. ${mc.rank}`}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl italic uppercase leading-[1.05] pr-1 text-white group-hover:text-brand transition-colors">
                    {mc.name}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 bg-zinc-950/60">
                <div className="p-4 sm:p-5">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                    <Eye size={13} className="text-brand" /> Solo views
                  </div>
                  <p className="font-display text-2xl italic text-white">{formatViewCount(mc.totalViews)}</p>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-500">Solo battles</div>
                  <p className="font-display text-2xl italic text-white">{mc.battleCount}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-end border-t border-white/10 pt-6">
          <Link
            href="/peoples-vote"
            className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.16em] text-brand transition hover:text-white"
          >
            View the full People&apos;s League <ChevronRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
