import Image from "next/image";
import type { ReactNode } from "react";

export const LEAGUE_INLINE_LINK_CLASS =
  "font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:rounded-sm";

export interface LeagueHeaderProps {
  logoSrc: string;
  logoWidth?: number;
  logoHeight?: number;
  logoClassName?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

export function LeagueHeader({
  logoSrc,
  logoWidth = 320,
  logoHeight = 320,
  logoClassName = "h-40 w-40 shrink-0 object-contain md:h-48 md:w-48",
  title,
  description,
  children,
}: LeagueHeaderProps) {
  return (
    <header className="mb-8 md:mb-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
      <Image
        src={logoSrc}
        alt=""
        width={logoWidth}
        height={logoHeight}
        priority
        aria-hidden="true"
        className={logoClassName}
      />
      <div className="min-w-0 flex-1">
        <h1 className="font-display text-4xl uppercase italic leading-none text-white md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-sm leading-relaxed text-zinc-300 md:text-lg">
            {description}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}
