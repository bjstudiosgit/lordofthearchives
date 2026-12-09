import type { ReactNode } from "react";

const serializeStructuredData = (value: object) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

export interface LeagueArchiveLayoutProps {
  children: ReactNode;
  structuredData?: object[];
  selectionClassName?: string;
}

export function LeagueArchiveLayout({
  children,
  structuredData,
  selectionClassName = "selection:bg-brand selection:text-black",
}: LeagueArchiveLayoutProps) {
  return (
    <main className={`min-h-screen bg-zinc-950 pt-32 pb-24 text-white ${selectionClassName}`}>
      {structuredData?.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeStructuredData(schema),
          }}
        />
      ))}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </main>
  );
}
