import Link from "next/link";
import { History, Mic2, Swords, Trophy, Eye } from "lucide-react";
import ArchiveSearch from "./ArchiveSearch";
import Vinyl from "./Vinyl";
import styles from "./ArchiveHero.module.css";

const icons = { Battles: Swords, MCs: Mic2, Leagues: Trophy, Views: Eye };

export default function ArchiveHero({ stats, leagues }: {
  stats: { value: string; label: keyof typeof icons; href: string }[];
  leagues: { name: string; href: string }[];
}) {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.sleeve}>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <h1 id="hero-heading">Lord of the <span>Archives</span></h1>
            <p>Battle footage, results and MC records going back to 2004.</p>
            <ArchiveSearch leagues={leagues} />
            <div className={styles.actions}>
              <a href="#hero-archives"><History size={15} /> Timeline</a>
            </div>
          </div>
          <Vinyl />
        </div>
      </div>
      <div className={styles.stats}>
        {stats.map(({ label, value, href }) => {
          const Icon = icons[label];
          return <Link key={label} href={href}><Icon aria-hidden="true" /><strong>{value}</strong>{label}</Link>;
        })}
      </div>
    </section>
  );
}
