import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Crown, Trophy } from "lucide-react";
import { getLotaLeagueStandings, getPeopleChampionStandings } from "../data/leaderboards";
import { formatViewCount } from "../data/viewCounts";
import styles from "./HomeRankings.module.css";

type Stat = [label: string, value: string | number];

interface RankingEntry {
  slug: string;
  rank: number;
  name: string;
  image: string;
  stats: [Stat, ...Stat[]];
}

function Portrait({ mc, featured = false }: { mc: RankingEntry; featured?: boolean }) {
  if (!mc.image || !existsSync(join(process.cwd(), "public", mc.image))) {
    return <span className={styles.initial} aria-hidden="true">{mc.name[0]}</span>;
  }
  const thumbnail = mc.image.replace(/\.webp$/i, "-160.webp");
  const useThumbnail = !featured && thumbnail !== mc.image && existsSync(join(process.cwd(), "public", thumbnail));
  return (
    <img
      src={useThumbnail ? thumbnail : mc.image}
      alt=""
      loading="lazy"
      decoding="async"
      width={featured ? 400 : 64}
      height={featured ? 400 : 64}
    />
  );
}

function RankingBoard({ title, description, label, entries, href, linkText }: {
  title: ReactNode;
  description: ReactNode;
  label: ReactNode;
  entries: RankingEntry[];
  href: string;
  linkText: string;
}) {
  const [first, ...others] = entries;
  if (!first) return null;

  return (
    <section className={styles.board}>
      <h2>{title}</h2>
      <p className={styles.description}>{description}</p>
      <div className={styles.table}>
        <Link className={styles.leader} href={`/mc/${first.slug}`}>
          <div className={styles.portrait}><Portrait mc={first} featured /></div>
          <span className={styles.label}>{label}</span>
          <h3>{first.name} <ArrowUpRight size={22} aria-hidden="true" /></h3>
          <dl>
            {first.stats.map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt><dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Link>
        <ol start={2}>
          {others.map((mc) => (
            <li key={mc.slug}>
              <Link className={styles.row} href={`/mc/${mc.slug}`}>
                <span className={styles.rank} aria-hidden="true">{String(mc.rank).padStart(2, "0")}</span>
                <div className={styles.thumb}><Portrait mc={mc} /></div>
                <div className={styles.info}>
                  <h3>{mc.name}</h3>
                  <p>
                    {mc.stats.slice(1).map(([key, value]) => (
                      <span key={key}>{value} {key === "Record" ? <span className="sr-only">record</span> : key.toLowerCase()}</span>
                    ))}
                  </p>
                </div>
                <div className={styles.score}>
                  <strong>{mc.stats[0][1]}</strong>
                  <span>{mc.stats[0][0]}</span>
                </div>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
        <Link className={styles.full} href={href}>{linkText} <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export default function HomeRankings() {
  const people = getPeopleChampionStandings().slice(0, 4).map<RankingEntry>(mc => ({
    ...mc,
    stats: [["Solo views", formatViewCount(mc.totalViews)], ["Solo battles", mc.battleCount]],
  }));
  const league = getLotaLeagueStandings().slice(0, 4).map<RankingEntry>(mc => ({
    ...mc,
    stats: [["Points", mc.points], ["Record", `${mc.wins}W / ${mc.losses}L`], ["Views", formatViewCount(mc.totalViews)]],
  }));

  return (
    <div id="rankings" className={styles.rankings}>
      <div className={`${styles.boards} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}>
        <RankingBoard
          title={<>People’s <span>Champion</span></>}
          description={<>Ranked by YouTube views from solo <Link href="/pengame">PenGame</Link> and <Link href="/gzone">Gzone</Link> battles. Both MCs get the full view count for each battle.</>}
          label={<><Crown size={18} aria-hidden="true" /> Most watched</>}
          entries={people}
          href="/peoples-vote"
          linkText="Full People’s League"
        />
        <RankingBoard
          title={<>LOTA <span>League Table</span></>}
          description="A win earns three points and a loss costs one. When MCs are level on points, the one with more wins ranks higher."
          label={<><Trophy size={17} aria-hidden="true" /> League leader</>}
          entries={league}
          href="/lota-league"
          linkText="Full LOTA League"
        />
      </div>
    </div>
  );
}
