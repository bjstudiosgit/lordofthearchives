import { existsSync } from "node:fs";
import { join } from "node:path";
import { getPeopleChampionStandings } from "../data/leaderboards";
import PeopleChampionCarousel from "./PeopleChampionCarousel";

export default function PeopleChampionSpotlight() {
  const leaders = getPeopleChampionStandings()
    .slice(0, 4)
    .map((mc) => ({
      ...mc,
      hasImage: existsSync(join(process.cwd(), "public", mc.image.replace(/^\//, ""))),
    }));

  return <PeopleChampionCarousel leaders={leaders} />;
}
