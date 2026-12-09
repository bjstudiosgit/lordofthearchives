import BirthdayWeekend from "./BirthdayWeekend";
import { dontFlopBattles } from "../../data/dontFlop";
import { getArchiveMcHref } from "../../data/archiveMcProfiles";
import BattleCatalogue from "./BattleCatalogue";
import { LeagueArchiveLayout, LeagueHeader } from "../../components/league";

export const metadata = {
  title: "Don't Flop Rap Battles | Lord of the Archives",
  description: "Browse Don't Flop rap battles, watch the recordings and explore MC battle histories.",
  alternates: { canonical: "https://www.lordofthearchives.co.uk/dont-flop" },
};

const mcNames = new Set(dontFlopBattles.flatMap((battle) => battle.sides.flat()));
const mcLinks = Object.fromEntries([...mcNames].map((name) => [name, getArchiveMcHref(name)]));

export default function DontFlopPage() {
  return (
    <LeagueArchiveLayout>
      <LeagueHeader
        logoSrc="/assets/leagues/dont-flop-logo.png"
        logoWidth={320}
        logoHeight={320}
        title={
          <>
            Don&apos;t <span className="text-brand">Flop</span>
          </>
        }
        description={`Browse ${dontFlopBattles.length.toLocaleString("en-GB")} Don't Flop rap battles in the archive, featuring flyer-verified event cards, surviving match recordings, and linked MC battle histories.`}
      />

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
    </LeagueArchiveLayout>
  );
}
