import { allProfileMcs, archiveMcBattles } from "../../data/archiveMcProfiles";
import { hasBattlePage } from "../../data/battleTypes";
import { gzoneBattles } from "../../data/gzone";
import { getBattleHref, pengameBattles } from "../../data/pengameBattles";
import { parseViewCount } from "../../data/viewCounts";

export const dynamic = "force-static";

// Only send the searchable labels and public routes to the browser.
export function GET() {
  const mcs = allProfileMcs.map(mc => ({
    title: mc.name, href: "/mc/" + mc.slug, alias: mc.nickname || undefined,
  }));
  const catalogue = archiveMcBattles
    .filter(b => b.battleHref && !b.upcoming)
    .map(b => {
      let start = 0;
      const sides = b.sides?.map(team => {
        const names = b.names.slice(start, start + team.length);
        start += team.length;
        return names.join(" & ");
      });
      return {
        title: (sides ?? b.names).join(" vs "),
        href: b.battleHref!,
        league: b.archiveHref,
        views: b.views ?? 0,
      };
    });
  const core = [...pengameBattles, ...gzoneBattles].filter(hasBattlePage).map(b => ({
    title: b.displayTitle || b.title, href: getBattleHref(b),
    league: b.theme === "gzone" ? "/gzone" : "/pengame", views: parseViewCount(b.views),
  }));
  const battles = [...catalogue, ...core]
    .sort((a, b) => b.views - a.views)
    .map(({ title, href, league }) => ({ title, href, league }));
  return Response.json([...new Map([...mcs, ...battles].map(row => [row.href, row])).values()]);
}
