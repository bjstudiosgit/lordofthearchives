"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { formatBattleDate } from "../../data/battleDates";
import { formatViewCount } from "../../data/viewCounts";
import {
  BattleArchiveRow,
  BattleArchiveTable,
  BattleDateCell,
  BattleEpisodeCell,
  BattleMatchupCell,
  BattleSides,
  BattleStatusCell,
  BattleViewsCell,
  LeagueEventSection,
} from "../../components/league";

type Entry = { slug: string; title: string; sides: string[][]; date: string; views?: number; archiveStatus?: "complete" | "in-progress" };
const pageSize = 40;
const pageButton =
  "inline-flex items-center gap-1 rounded-xl border border-white/10 bg-zinc-900/40 px-3 py-2 text-sm text-zinc-200 transition-colors hover:border-brand/60 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 disabled:pointer-events-none disabled:opacity-30 sm:px-4";

export default function BattleCatalogue({ battles, mcLinks }: { battles: Entry[]; mcLinks: Record<string, string> }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("archive");

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = battles.filter((battle) => {
      const searchable = [battle.title, ...battle.sides.flat()].join(" ").toLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
    if (sort === "views") return [...matches].sort((a, b) => (b.views ?? -1) - (a.views ?? -1));
    return matches;
  }, [battles, query, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, filtered.length);
  const updateSearch = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  return (
    <LeagueEventSection
      id="catalogue"
      title="Full Battle Catalogue"
      ariaLabel="Don't Flop battle catalogue"
      className="scroll-mt-32"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-lg">
          <label htmlFor="battle-search" className="mb-2 block text-sm font-medium text-zinc-200">
            Find a battle or MC
          </label>
          <div className="relative">
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              id="battle-search"
              value={query}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Search by MC or matchup"
              className="w-full rounded-xl border border-white/10 bg-zinc-900/60 py-2.5 pl-10 pr-11 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => updateSearch("")}
                className="absolute inset-y-0 right-0 grid w-11 place-items-center text-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 rounded-r-xl"
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-zinc-300">
          Sort by
          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-white/10 bg-zinc-900/60 px-3 py-2 text-sm text-white outline-none transition-colors focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <option value="archive">Archive order</option>
            <option value="views">Most viewed</option>
          </select>
        </label>
        <p className="text-sm text-zinc-400" aria-live="polite">
          {filtered.length ? `${(start + 1).toLocaleString("en-GB")}-${end.toLocaleString("en-GB")} of ` : ""}
          {filtered.length.toLocaleString("en-GB")} battles
        </p>
      </div>

      <BattleArchiveTable>
        {filtered.slice(start, end).map((battle, index) => {
          const href = `/dont-flop/${battle.slug}`;
          const formattedDate = battle.date ? formatBattleDate(battle.date) : undefined;

          return (
            <BattleArchiveRow key={battle.slug} href={href}>
              <BattleEpisodeCell
                label={start + index + 1}
                href={href}
                ariaLabel={`View ${battle.title}`}
              />
              <BattleMatchupCell mobileMeta={formattedDate}>
                <BattleSides
                  sides={battle.sides.map((side) => ({
                    participants: side.map((name) => ({
                      name,
                      href: mcLinks[name],
                    })),
                  }))}
                  battleHref={href}
                  vsAriaLabel={`Open ${battle.title}`}
                />
              </BattleMatchupCell>
              <BattleDateCell
                label={formattedDate ?? "\u2014"}
                dateTime={battle.date || undefined}
                title="YouTube publication date"
              />
              <BattleViewsCell label={formatViewCount(battle.views, "\u2014")} />
              <BattleStatusCell status={battle.archiveStatus === "complete" ? "Archived" : "Catalogued"} />
            </BattleArchiveRow>
          );
        })}
        {!filtered.length && (
          <tr>
            <td colSpan={5} className="px-5 py-10 text-center text-sm text-zinc-400">
              No battles match your search.
            </td>
          </tr>
        )}
      </BattleArchiveTable>

      {pages > 1 && (
        <nav aria-label="Battle catalogue pages" className="mt-5 flex items-center justify-between gap-2">
          <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)} className={pageButton}>
            <ChevronLeft size={16} aria-hidden="true" />
            Previous
          </button>
          <span className="text-center text-sm text-zinc-400" aria-live="polite">
            Page {page} of {pages}
          </span>
          <button type="button" disabled={page === pages} onClick={() => setPage(page + 1)} className={pageButton}>
            Next
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </nav>
      )}
    </LeagueEventSection>
  );
}
