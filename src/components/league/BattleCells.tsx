import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Calendar } from "lucide-react";
import { ArchiveStatus } from "./ArchiveStatus";
import { WinnerIndicator } from "./WinnerIndicator";

export const LEAGUE_MC_LINK_CLASS =
  "transition-colors duration-200 hover:text-brand hover:underline underline-offset-4 decoration-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:rounded-sm";

export interface BattleEpisodeCellProps {
  label: ReactNode;
  href?: string;
  ariaLabel?: string;
}

export function BattleEpisodeCell({
  label,
  href,
  ariaLabel,
}: BattleEpisodeCellProps) {
  return (
    <td className="px-3 py-2.5 md:px-6 md:py-3.5 whitespace-nowrap">
      {href ? (
        <Link
          href={href}
          className="font-mono text-brand text-xs md:text-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:rounded-sm"
          aria-label={ariaLabel}
        >
          {label}
        </Link>
      ) : (
        <span className="font-mono text-xs text-zinc-500 md:text-sm">{label}</span>
      )}
    </td>
  );
}

export interface BattleParticipant {
  name: string;
  href?: string;
  isWinner?: boolean;
  winnerLabel?: string;
}

export interface BattleSide {
  participants: BattleParticipant[];
  isWinner?: boolean;
  winnerLabel?: string;
  separator?: string;
}

export interface BattleSidesProps {
  sides: BattleSide[];
  battleHref?: string;
  vsAriaLabel?: string;
  unlinkedVsTitle?: string;
  suffix?: ReactNode;
  uppercase?: boolean;
}

export function BattleSides({
  sides,
  battleHref,
  vsAriaLabel,
  unlinkedVsTitle = "Analysis pending editorial review",
  suffix,
  uppercase = false,
}: BattleSidesProps) {
  const linkClass = `${LEAGUE_MC_LINK_CLASS}${uppercase ? " uppercase" : ""}`;
  const textClass = uppercase ? "uppercase" : undefined;

  return (
    <span className="text-sm md:text-[17px] font-semibold text-zinc-100 flex flex-wrap items-center gap-2 md:gap-2.5">
      {sides.map((side, sideIndex) => {
        const isSingleParticipant = side.participants.length === 1;
        const isRightSide = sideIndex > 0;
        const isFreeForAll = sides.length > 2;
        const separator = side.separator ?? "&";

        return (
          <Fragment key={sideIndex}>
            {sideIndex > 0 && (
              battleHref ? (
                <Link
                  href={battleHref}
                  className="text-zinc-500 text-[10px] md:text-xs font-medium hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:rounded-sm"
                  aria-label={vsAriaLabel}
                >
                  VS
                </Link>
              ) : (
                <span
                  className="text-[10px] text-zinc-600 md:text-xs font-medium"
                  title={unlinkedVsTitle}
                >
                  VS
                </span>
              )
            )}
            <span className="inline-flex flex-wrap items-center gap-1.5">
              {(!isRightSide || isFreeForAll) && side.isWinner && (
                <WinnerIndicator label={side.winnerLabel} />
              )}
              {side.participants.map((participant, participantIndex) => {
                const showWinnerBefore =
                  Boolean(participant.isWinner) && (isFreeForAll || !isRightSide || !isSingleParticipant);
                const showWinnerAfter =
                  Boolean(participant.isWinner) && !isFreeForAll && isRightSide && isSingleParticipant;

                return (
                  <Fragment key={`${participant.name}-${participantIndex}`}>
                    {participantIndex > 0 && (
                      <span className="text-zinc-400 font-normal">{separator}</span>
                    )}
                    {showWinnerBefore && (
                      <WinnerIndicator label={participant.winnerLabel} />
                    )}
                    {participant.href ? (
                      <Link href={participant.href} className={linkClass}>
                        {participant.name}
                      </Link>
                    ) : (
                      <span className={textClass}>{participant.name}</span>
                    )}
                    {showWinnerAfter && (
                      <WinnerIndicator label={participant.winnerLabel} />
                    )}
                  </Fragment>
                );
              })}
              {isRightSide && !isFreeForAll && side.isWinner && (
                <WinnerIndicator label={side.winnerLabel} />
              )}
            </span>
          </Fragment>
        );
      })}
      {suffix && (
        <span className="text-sm md:text-[17px] font-semibold text-zinc-300">
          {suffix}
        </span>
      )}
    </span>
  );
}

export interface BattleMatchupCellProps {
  children: ReactNode;
  mobileMeta?: ReactNode;
}

export function BattleMatchupCell({
  children,
  mobileMeta,
}: BattleMatchupCellProps) {
  return (
    <td className="px-3 py-2.5 md:px-6 md:py-3.5">
      <div className="block group-hover:translate-x-1 transition-transform">
        {children}
      </div>
      {mobileMeta && (
        <div className="mt-1 text-xs text-zinc-400 md:hidden">{mobileMeta}</div>
      )}
    </td>
  );
}

export interface BattleDateCellProps {
  label?: string | null;
  dateTime?: string;
  title?: string;
}

export function BattleDateCell({
  label,
  dateTime,
  title,
}: BattleDateCellProps) {
  const hasDateValue = Boolean(label && label !== "—");

  return (
    <td
      className="hidden md:table-cell px-3 py-2.5 md:px-6 md:py-3.5 whitespace-nowrap"
      title={title}
    >
      {hasDateValue ? (
        <div className="flex items-center gap-2 text-zinc-300 text-xs md:text-sm">
          <Calendar size={14} className="text-zinc-400 shrink-0" aria-hidden="true" />
          {dateTime ? <time dateTime={dateTime}>{label}</time> : label}
        </div>
      ) : (
        <span className="text-zinc-500 text-xs md:text-sm">{"\u2014"}</span>
      )}
    </td>
  );
}

export interface BattleViewsCellProps {
  label: string;
  ariaLabel?: string;
}

export function BattleViewsCell({ label, ariaLabel }: BattleViewsCellProps) {
  return (
    <td className="hidden md:table-cell px-3 py-2.5 md:px-6 md:py-3.5 whitespace-nowrap">
      <div
        className="text-zinc-200 font-mono text-xs md:text-sm font-medium"
        aria-label={ariaLabel}
      >
        {label}
      </div>
    </td>
  );
}

export interface BattleStatusCellProps {
  status: string;
}

export function BattleStatusCell({ status }: BattleStatusCellProps) {
  return (
    <td className="px-3 py-2.5 md:px-6 md:py-3.5 text-right md:text-left whitespace-nowrap">
      <ArchiveStatus status={status} />
    </td>
  );
}

export interface BattleMetaCellProps {
  value?: string | null;
  hideBelow?: "md" | "lg";
}

export function BattleMetaCell({ value, hideBelow = "lg" }: BattleMetaCellProps) {
  const visibility = hideBelow === "md" ? "hidden md:table-cell" : "hidden lg:table-cell";

  return (
    <td className={`${visibility} px-3 py-2.5 md:px-6 md:py-3.5 text-xs md:text-sm`}>
      {value ? (
        <span className="text-zinc-300 font-medium">{value}</span>
      ) : (
        <span className="text-zinc-600">{"\u2014"}</span>
      )}
    </td>
  );
}
