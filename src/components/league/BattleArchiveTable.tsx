import type { ReactNode } from "react";

export interface LeagueTableColumn {
  key: string;
  label: string;
  hideBelow?: "md" | "lg";
  align?: "left" | "right" | "right-mobile-left-desktop";
  className?: string;
}

export const DEFAULT_BATTLE_COLUMNS: LeagueTableColumn[] = [
  { key: "ep", label: "Ep" },
  { key: "battle", label: "Battle" },
  { key: "date", label: "Date", hideBelow: "md" },
  { key: "views", label: "Views", hideBelow: "md" },
  { key: "status", label: "Status", align: "right-mobile-left-desktop" },
];

export interface BattleArchiveTableProps {
  columns?: LeagueTableColumn[];
  caption?: string;
  tableClassName?: string;
  children: ReactNode;
}

export function BattleArchiveTable({
  columns = DEFAULT_BATTLE_COLUMNS,
  caption,
  tableClassName = "",
  children,
}: BattleArchiveTableProps) {
  return (
    <div className="bg-zinc-900/20 rounded-3xl border border-white/5 overflow-x-clip">
      <div className="overflow-x-auto md:overflow-visible">
        <table className={`w-full text-left border-collapse ${tableClassName}`.trim()}>
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="border-b border-white/10">
              {columns.map((column, index) => {
                const visibility =
                  column.hideBelow === "md"
                    ? "hidden md:table-cell"
                    : column.hideBelow === "lg"
                      ? "hidden lg:table-cell"
                      : "";
                const alignment =
                  column.align === "right"
                    ? "text-right"
                    : column.align === "right-mobile-left-desktop"
                      ? "text-right md:text-left"
                      : "";
                const rounding =
                  index === 0
                    ? "first:rounded-tl-3xl"
                    : index === columns.length - 1
                      ? "last:rounded-tr-3xl"
                      : "";

                return (
                  <th
                    key={column.key}
                    scope="col"
                    className={`md:sticky md:top-[80px] z-20 ${rounding} bg-zinc-900/95 backdrop-blur-md px-3 py-3 md:px-6 md:py-3.5 text-[10px] md:text-xs font-semibold tracking-wide text-zinc-300 border-b border-white/10 ${visibility} ${alignment} ${column.className ?? ""}`.trim()}
                  >
                    {column.label}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">{children}</tbody>
        </table>
      </div>
    </div>
  );
}
