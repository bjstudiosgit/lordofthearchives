"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, Trophy } from "lucide-react";
import styles from "./ArchiveTimeline.module.css";

export interface ArchiveLeague {
  step: string;
  year: string;
  name: string;
  logo: string;
  colour: string;
  archivePeriod?: string;
  location: string;
  story: string;
  count: number;
  href: string;
  leagueHref: string | null;
  highlights: [year: number, event: string, matchup: string, href: string, section?: string][];
}

export default function ArchiveTimeline({ leagues }: { leagues: ArchiveLeague[] }) {
  const [active, setActive] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mobile = window.matchMedia("(width < 900px)");
    const updateLayout = () => setHorizontal(mobile.matches);
    const readHash = () => {
      const index = leagues.findIndex(({ step }) => location.hash === "#stop-" + step);
      if (index >= 0) setActive(index);
    };
    updateLayout();
    readHash();
    mobile.addEventListener("change", updateLayout);
    window.addEventListener("hashchange", readHash);
    return () => {
      mobile.removeEventListener("change", updateLayout);
      window.removeEventListener("hashchange", readHash);
    };
  }, [leagues]);

  function select(index: number, focus = false) {
    const next = (index + leagues.length) % leagues.length;
    setActive(next);
    window.history.replaceState(null, "", "#stop-" + leagues[next].step);
    if (focus) tabs.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  }

  function handleKeys(event: KeyboardEvent) {
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowUp": select(active - 1, true); break;
      case "ArrowRight":
      case "ArrowDown": select(active + 1, true); break;
      case "Home": select(0, true); break;
      case "End": select(leagues.length - 1, true); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <section id="hero-archives" className={styles.timeline} aria-labelledby="timeline-heading">
      {/* Year links land above the panel even when the selected tab is last. */}
      {leagues.map(({ step }) => (
        <span key={step} id={`stop-${step}`} aria-hidden="true" className="absolute left-0 top-0" />
      ))}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={styles.heading}>
          <h2 id="timeline-heading">Archive <span>timeline</span></h2>
          <div className={styles.controls}>
            <span aria-live="polite" aria-atomic="true">
              <span className="sr-only">{leagues[active].name} </span>
              <b>{String(active + 1).padStart(2, "0")}</b> / {String(leagues.length).padStart(2, "0")}
            </span>
            <button type="button" aria-label="Previous league" onClick={() => select(active - 1)}><ArrowLeft size={19} /></button>
            <button type="button" aria-label="Next league" onClick={() => select(active + 1)}><ArrowRight size={19} /></button>
          </div>
        </div>
        <div className={styles.layout}>
          <div className={styles.years} role="tablist" aria-label="League history" aria-orientation={horizontal ? "horizontal" : "vertical"} ref={tabs} onKeyDown={handleKeys}>
            {leagues.map(({ step, year, name }, i) => (
              <button
                key={step}
                id={`tab-${step}`}
                type="button"
                role="tab"
                aria-label={`${year} ${name}`}
                aria-selected={active === i}
                aria-controls={`history-${step}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => select(i)}
              >
                <span>{year}</span>
                <strong>{name}</strong>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>

          {leagues.map((league, i) => (
            <article
              key={league.step}
              id={`history-${league.step}`}
              role="tabpanel"
              aria-labelledby={`tab-${league.step}`}
              className={styles.panel}
              style={{ "--accent": league.colour } as CSSProperties}
              hidden={active !== i}
            >
              <header className={styles.banner}>
                <p><MapPin size={14} aria-hidden="true" /> {league.location}</p>
                <h3><Link href={league.href}>{league.name}</Link></h3>
                <div className={styles.links}>
                  <Link href={league.href}>Browse {league.count.toLocaleString("en-GB")} battles <ArrowUpRight size={15} /></Link>
                  {league.leagueHref && <Link href={league.leagueHref}><Trophy size={14} /> Standings</Link>}
                </div>
                <Image src={`/assets/leagues/${league.logo}`} alt="" width={180} height={180} />
              </header>
              <p className={styles.story}>{league.story}</p>
              <ul className={styles.battles} aria-label={`Selected ${league.name} battles`}>
                {league.highlights.map(([year, event, matchup, href, section]) => (
                  <li key={href}>
                    <time>{year}</time>
                    {section ? <Link href={`${league.href}#${section}`}>{event}</Link> : <span>{event}</span>}
                    <Link className={styles.match} href={href} prefetch={false}>
                      {matchup} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
