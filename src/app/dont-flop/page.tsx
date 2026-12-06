import BirthdayWeekend from "./BirthdayWeekend";
import Image from "next/image";
import { dontFlopBattles } from "../../data/dontFlop";
import { getArchiveMcHref } from "../../data/archiveMcProfiles";
import BattleCatalogue from "./BattleCatalogue";

export const metadata = {
  title: "Don't Flop Rap Battles | Lord of the Archives",
  description: "Browse Don't Flop rap battles, watch the recordings and explore MC battle histories.",
  alternates: { canonical: "https://www.lordofthearchives.co.uk/dont-flop" },
};

const mcNames = new Set(dontFlopBattles.flatMap((battle) => battle.sides.flat()));
const mcLinks = Object.fromEntries([...mcNames].map((name) => [name, getArchiveMcHref(name)]));

export default function DontFlopPage() {
  return (
    <main className="min-h-screen bg-zinc-950 pb-24 pt-28 text-white md:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="flex items-center gap-4 border-b border-white/10 pb-6 sm:gap-7 sm:pb-9">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-zinc-900 sm:size-24">
            <Image src="/assets/leagues/dont-flop-logo.png" alt="" fill sizes="(min-width: 640px) 96px, 64px" className="object-contain" />
          </div>
          <div>
            <h1 className="font-display text-4xl uppercase italic leading-none sm:text-6xl">Don&apos;t Flop</h1>
            <p className="mt-2 text-sm text-zinc-400">
              {dontFlopBattles.length.toLocaleString("en-GB")} battles in the archive
            </p>
          </div>
        </header>
        <BirthdayWeekend eventId="inxvitable" />
        <BirthdayWeekend eventId="checkpoint-5" />
        <BirthdayWeekend eventId="institution-xv" />
        <BirthdayWeekend eventId="bristol-2019" />
        <BirthdayWeekend eventId="a3c-2015" />
        <BirthdayWeekend eventId="rapping-it-park-2015" />
        <BirthdayWeekend eventId="birthday-6-5" />
        <BirthdayWeekend eventId="raise-the-bar-brighton" />
        <BirthdayWeekend eventId="raise-the-bar-nottingham" />
        <BirthdayWeekend fifth />
        <BirthdayWeekend eventId="set-the-standard-vi" />
        <BirthdayWeekend />
        <BirthdayWeekend eventId="to-the-test-8" />
        <BirthdayWeekend eventId="north-vs-south-vol-2" />
        <BirthdayWeekend eventId="second-quarter-manchester" />
        <BattleCatalogue battles={dontFlopBattles} mcLinks={mcLinks} />
      </div>
    </main>
  );
}
