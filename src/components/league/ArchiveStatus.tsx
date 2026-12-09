export interface ArchiveStatusProps {
  status: string;
}

const getStatusColorClass = (status: string): string => {
  const normalized = status.trim().toLowerCase();

  if (normalized === "archived") return "text-emerald-300";
  if (normalized === "advertised" || normalized === "upcoming" || normalized === "members only") {
    return "text-amber-300";
  }
  if (
    normalized === "in production" ||
    normalized === "video in production" ||
    normalized === "confirmed"
  ) {
    return "text-sky-300";
  }
  if (normalized === "unconfirmed") return "text-zinc-500";

  // Catalogued and any other neutral archive state
  return "text-zinc-400";
};

export function ArchiveStatus({ status }: ArchiveStatusProps) {
  return (
    <span className={`text-xs md:text-sm font-semibold tracking-wide ${getStatusColorClass(status)}`}>
      {status}
    </span>
  );
}
