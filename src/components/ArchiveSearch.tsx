"use client";

import { ArrowRight, ArrowUpRight, Mic2, Play, Search, Trophy, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import styles from "./ArchiveHero.module.css";

type Entry = { title: string; href: string; league?: string; alias?: string };
type League = { name: string; href: string };
const clean = (value: string) => value.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]/g, "");
const listId = "archive-matches";

export default function ArchiveSearch({ leagues }: { leagues: League[] }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<Entry[]>();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);
  const leagueNames = useMemo(() => new Map(leagues.map(l => [l.href, l.name])), [leagues]);
  const index = useMemo(() => {
    const paths = leagues.map(({ name, href }) => ({ title: name, href, alias: name.split(" ").map(w => w[0]).join("") }));
    return [...paths, ...(rows || [])].map((entry: Entry) => ({
      ...entry, key: clean(entry.title.replace(/\s+vs\s+/gi, " ")), other: clean(entry.alias || ""),
      group: entry.league ? clean(leagueNames.get(entry.league) || "") : "",
    }));
  }, [rows, leagues, leagueNames]);

  async function load() {
    if (rows || loading.current) return;
    loading.current = true;
    setFailed(false);
    try {
      const response = await fetch("/archive-search.json");
      if (!response.ok) throw new Error();
      setRows(await response.json());
    } catch {
      setFailed(true);
    } finally {
      loading.current = false;
    }
  }

  const phrase = query.replace(/\s+(?:vs?|versus)\.?(?=\s|$)/gi, " ").trim();
  const key = clean(phrase);
  const matches = useMemo(() => {
    if (!key) return [];
    const words = phrase.split(/\s+/).map(clean).filter(Boolean);
    const ranked = [];
    for (const row of index) {
      const rank = row.key === key || row.other === key ? 0
        : row.key.startsWith(key) ? 1
        : row.key.includes(key) || row.other.includes(key) ? 2
        : words.every(word => row.key.includes(word) || row.group.includes(word)) ? 3 : 4;
      if (rank < 4) ranked.push({ row, score: rank + (row.league ? 2 : 0) });
    }
    return ranked.sort((a, b) => a.score - b.score).slice(0, 7).map(({ row }) => row);
  }, [index, key, phrase]);

  const show = open && Boolean(key);
  const selected = matches[active];
  function choose() {
    if (selected) {
      router.push(selected.href);
      setOpen(false);
    } else {
      input.current?.focus();
      setOpen(true);
      void load();
    }
  }

  return (
    <div onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      className={styles.search} role="search">
      <div className={styles.field}>
        <Search size={21} aria-hidden="true" />
        <input ref={input} type="text" role="combobox" value={query} autoComplete="off" spellCheck={false}
          aria-label="Search MCs, battles and leagues" placeholder="Search MCs, battles, leagues"
          aria-autocomplete="list" aria-expanded={show} aria-controls={listId}
          aria-activedescendant={show && selected ? "match-" + active : undefined}
          onChange={e => { if (panel.current) panel.current.scrollTop = 0; setQuery(e.target.value); setActive(0); setOpen(true); void load(); }}
          onFocus={() => { setOpen(true); void load(); }}
          onClick={() => setOpen(true)}
          onKeyDown={e => {
            if (e.key === "Escape") setOpen(false);
            if (e.key === "Enter") { e.preventDefault(); choose(); }
            if ((e.key === "ArrowDown" || e.key === "ArrowUp") && matches.length) {
              e.preventDefault();
              setOpen(true);
              const next = (active + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length;
              setActive(next);
              document.getElementById("match-" + next)?.scrollIntoView({ block: "nearest", behavior: "instant" });
            }
          }} />
        {query && <button aria-label="Clear search" onClick={() => {
          setQuery(""); setActive(0); input.current?.focus();
        }}><X size={17} /></button>}
        <button className={styles.go} aria-label={selected ? "Open " + selected.title : "Search archive"}
          onClick={choose}><ArrowRight size={21} /></button>
      </div>
      <div ref={panel} className={styles.results} hidden={!show}>
        <div role="listbox" id={listId} aria-label="Archive matches">
          {matches.map((row, i) => {
            const league = leagueNames.has(row.href);
            const Icon = league ? Trophy : row.league ? Play : Mic2;
            return (
              <a key={row.href} href={row.href} id={"match-" + i} role="option" aria-selected={i === active}
                tabIndex={-1} onMouseDown={e => e.preventDefault()} onMouseMove={() => setActive(i)}>
                <Icon size={15} aria-hidden="true" />
                <span>{row.title}</span>
                <small>{league ? "League" : row.league ? leagueNames.get(row.league) : "MC"}</small>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            );
          })}
        </div>
        {!matches.length && <p role="status">{failed ? "Search unavailable. Press Enter to retry." :
          rows ? "No matches. Try another name or spelling." : "Searching the archive…"}</p>}
      </div>
    </div>
  );
}
