import type { ReactNode } from "react";

export interface LeagueEventSectionProps {
  id?: string;
  title?: ReactNode;
  venue?: string;
  headingLevel?: "h2" | "h3";
  subtitle?: ReactNode;
  headerRight?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

export function LeagueEventSection({
  id,
  title,
  venue,
  headingLevel = "h2",
  subtitle,
  headerRight,
  aside,
  footer,
  ariaLabel,
  className = "mb-12 scroll-mt-32",
  children,
}: LeagueEventSectionProps) {
  const Heading = headingLevel;

  return (
    <section id={id} aria-label={ariaLabel} className={className}>
      {(title || subtitle || headerRight) && (
        <div className="mb-4 md:mb-5">
          <div className={headerRight ? "flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-6" : undefined}>
            {title && (
              <Heading className="text-xl md:text-2xl font-semibold text-zinc-200">
                {title}
                {venue && <span className="text-zinc-400">{" \u00b7 "}{venue}</span>}
              </Heading>
            )}
            {headerRight && (
              <div className="min-w-0 text-sm text-zinc-400 md:text-right">
                {headerRight}
              </div>
            )}
          </div>
          {subtitle && (
            typeof subtitle === "string" ? (
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{subtitle}</p>
            ) : (
              subtitle
            )
          )}
        </div>
      )}
      {aside ? (
        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div className="min-w-0">{children}</div>
          {aside}
        </div>
      ) : (
        children
      )}
      {footer && <div className="mt-3 text-sm text-zinc-400">{footer}</div>}
    </section>
  );
}
