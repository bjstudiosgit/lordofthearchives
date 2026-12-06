"use client";

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import BattleRow from "../talk-is-cheap/BattleRow";
import { formatViewCount } from "../../data/viewCounts";

type Entry = { slug: string; title: string; sides: string[][]; date: string; views?: number };
const pageSize = 40;
const pageButton = "inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-2 text-sm hover:border-brand disabled:pointer-events-none disabled:opacity-30 sm:px-4";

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
    if (sort === "views") return matches.sort((a, b) => (b.views ?? -1) - (a.views ?? -1));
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
    <section className="mt-7" aria-label="Don't Flop battle catalogue">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-lg">
          <label htmlFor="battle-search" className="mb-2 block text-sm font-medium text-zinc-200">Find a battle or MC</label>
          <div className="relative">
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              id="battle-search"
              value={query}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Search by MC or matchup"
              className="w-full rounded-xl border border-white/15 bg-zinc-900 py-3 pl-10 pr-11 text-white outline-none focus:border-brand"
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => updateSearch("")} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-zinc-400 hover:text-white">
                <X size={17} />
              </button>
            )}
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-zinc-300">
          Sort by
          <select
            value={sort}
            onChange={(event) => { setSort(event.target.value); setPage(1); }}
            className="rounded-lg border border-white/15 bg-zinc-900 px-3 py-2 text-white"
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

      <div className="overflow-hidden rounded-3xl border border-white/5 bg-zinc-900/20">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/5 bg-zinc-900/40 text-[10px] font-semibold tracking-wide text-zinc-400 md:text-xs">
                <th scope="col" className="w-12 px-2 py-3 md:w-[10%] md:px-6 md:py-5">Ep</th>
                <th scope="col" className="px-2 py-3 md:px-6 md:py-5">Battle</th>
                <th scope="col" className="hidden md:w-[21.5%] px-6 py-5 md:table-cell">Date</th>
                <th scope="col" className="hidden md:w-[10%] px-6 py-5 md:table-cell">Views</th>
                <th scope="col" className="w-24 px-2 py-3 text-right md:w-[15%] md:px-6 md:py-5 md:text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.slice(start, end).map((battle, index) => {
                const href = `/dont-flop/${battle.slug}`;
                return (
                  <BattleRow key={battle.slug} href={href}>
                    <td className="px-2 py-3 md:px-6 md:py-6">
                      <Link href={href} aria-label={`View ${battle.title}`} className="font-mono text-[10px] text-brand hover:underline md:text-sm">
                        {start + index + 1}
                      </Link>
                    </td>
                    <td className="px-2 py-3 md:px-6 md:py-6">
                      <div className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-zinc-100 md:gap-3 md:text-lg">
                        {battle.sides.map((side, sideIndex) => (
                          <Fragment key={sideIndex}>
                            {sideIndex > 0 && (
                              <Link href={href} className="text-[10px] text-zinc-400 hover:text-brand md:text-sm" aria-label={`Open ${battle.title}`}>VS</Link>
                            )}
                            <span className="inline-flex flex-wrap items-center gap-1 md:gap-2">
                              {side.map((name, artistIndex) => (
                                <Fragment key={artistIndex}>
                                  {artistIndex > 0 && <span className="text-zinc-400">&amp;</span>}
                                  <Link href={mcLinks[name]} className="underline-offset-4 transition-colors hover:text-brand hover:underline">{name}</Link>
                                </Fragment>
                              ))}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                      {battle.date && <p className="mt-1 text-xs text-zinc-400 md:hidden">{battle.date}</p>}
                    </td>
                    <td className="hidden px-6 py-6 text-xs text-zinc-400 md:table-cell">
                      {battle.date ? <div className="flex items-center gap-2"><Calendar size={14} aria-hidden="true" />{battle.date}</div> : "\u2014"}
                    </td>
                    <td className="hidden px-6 py-6 font-mono text-xs text-zinc-100 md:table-cell">
                      <div className="flex items-center gap-2"><span className="size-1 rounded-full bg-brand/50" aria-hidden="true" />{formatViewCount(battle.views, "\u2014")}</div>
                    </td>
                    <td className="px-2 py-3 text-right text-xs font-semibold text-brand md:px-6 md:py-6 md:text-left md:text-sm">Catalogued</td>
                  </BattleRow>
                );
              })}
              {!filtered.length && <tr><td colSpan={5} className="px-5 py-10 text-center text-sm text-zinc-400">No battles match your search.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {pages > 1 && (
        <nav aria-label="Battle catalogue pages" className="mt-5 flex items-center justify-between gap-2">
          <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)} className={pageButton}><ChevronLeft size={16} aria-hidden="true" />Previous</button>
          <span className="text-center text-sm text-zinc-400" aria-live="polite">Page {page} of {pages}</span>
          <button type="button" disabled={page === pages} onClick={() => setPage(page + 1)} className={pageButton}>Next<ChevronRight size={16} aria-hidden="true" /></button>
        </nav>
      )}
    </section>
  );
}
