import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const flyer = "/assets/events/talk-is-cheap-clash-of-the-titans.webp";

export const metadata: Metadata = {
  title: "Trappy vs Zen | Talk Is Cheap Battle",
  description: "Trappy faces Zen at Clash of the Titans on 29 January 2027 at Impossible Nightclub, Manchester.",
  alternates: { canonical: "https://www.lordofthearchives.co.uk/talk-is-cheap/trappy-vs-zen" },
  openGraph: { images: [{ url: flyer, width: 415, height: 739, alt: "Clash of the Titans event flyer" }] },
};

export default function TrappyVsZenPage() {
  return (
    <main className="min-h-screen bg-zinc-950 pb-24 pt-32 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/talk-is-cheap#clash-of-the-titans"
          className="mb-12 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors hover:text-brand"
        >
          <ArrowLeft size={16} /> Back to Talk Is Cheap
        </Link>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <section className="rounded-3xl border border-white/10 bg-zinc-900/50 p-6 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-widest text-brand">Clash of the Titans</p>
            <h1 className="mt-3 font-display text-5xl uppercase italic leading-tight md:text-7xl">
              Trappy <span className="text-brand">VS</span> Zen
            </h1>
            <p className="mt-5 text-zinc-300">
              <time dateTime="2027-01-29">29 January 2027</time> · Impossible Nightclub, Manchester
            </p>
            <p className="mt-3 text-sm font-semibold text-brand">Upcoming</p>
          </section>

          <a href={flyer} className="block w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 hover:border-brand">
            <Image
              src={flyer}
              width={415}
              height={739}
              alt="View full flyer for Trappy vs Zen at Clash of the Titans"
              className="h-auto w-full"
            />
          </a>
        </div>
      </div>
    </main>
  );
}
