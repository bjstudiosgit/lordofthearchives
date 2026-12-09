"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";

export interface BattleArchiveRowProps {
  href?: string;
  children: ReactNode;
  animatedIndex?: number;
  hoverClassName?: string;
}

export function BattleArchiveRow({
  href,
  children,
  hoverClassName = "league-battle-row",
}: BattleArchiveRowProps) {
  const router = useRouter();

  return (
    <tr
      className={`group transition-colors duration-200 ${hoverClassName}${href ? " cursor-pointer" : ""}`}
      onClick={(event) => {
        if (!href) return;
        if ((event.target as HTMLElement).closest("a, button")) return;
        if (window.getSelection()?.toString()) return;

        const isExternal = /^https?:\/\//i.test(href);
        if (isExternal || event.ctrlKey || event.metaKey || event.shiftKey) {
          window.open(href, "_blank", "noopener,noreferrer");
        } else {
          router.push(href);
        }
      }}
    >
      {children}
    </tr>
  );
}

export default BattleArchiveRow;
