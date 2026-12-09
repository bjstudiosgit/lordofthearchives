import type { ReactNode } from "react";

export interface EventSectionHeaderProps {
  label: ReactNode;
  colSpan?: number;
}

export function EventSectionHeader({
  label,
  colSpan = 5,
}: EventSectionHeaderProps) {
  return (
    <tr className="border-y border-brand/20 bg-brand/[0.06]">
      <th
        colSpan={colSpan}
        className="px-3 py-2.5 md:px-6 md:py-3 text-left text-xs md:text-sm font-semibold tracking-wide text-brand"
      >
        {label}
      </th>
    </tr>
  );
}
