type NullableString = string | null;

export interface Battle {
  id: string;
  slug: string;
  mc1: string;
  mc2: string;
  mc3?: string;
  mc4?: string;
  title: string;
  displayTitle?: NullableString;
  date?: string;
  dateType?: "upload";
  videoUploadDate?: string;
  membersOnly?: boolean;
  videoUrl?: NullableString;
  battlePageEnabled?: boolean;
  views?: string | number | null;
  winner?: string;
  winner2?: string;
  resultSource?: "official" | "lota";
  communityVerdict?: { winner: string; summary: string };
  isUnreleased?: boolean;
  theme: string;
  season: number | string;
  competition?: NullableString;
  subGroup?: NullableString;
  stage?: NullableString;
  group?: NullableString;
  tag?: NullableString;
  customEp?: string;
  seasonOrder?: number;
  statusNote?: string;
  archiveStatus?: "complete" | "in-progress";
  host?: string;
  judges?: string[];
  props?: {
    name: string;
    user: string;
    icon: string;
  }[];
  clashSummary?: string;
  performanceAnalysis?: {
    performer: string;
    overview: string;
    lyricalThemes: string;
    keyTechnicalHighlights: {
      title: string;
      description: string;
    }[];
  }[];
  notableBars?: {
    performer?: string;
    theme?: string;
    bar: string;
    explanation?: string;
  }[];
  oddMoments?: string[];
  coolMoments?: string[];
  postBattleContext?: string;
  judgementSummary?: {
    verdict: string;
    summary: string;
  };
}

export const hasCompletedBattleAnalysis = (battle: Battle): boolean =>
  battle.archiveStatus !== "in-progress" &&
  Boolean(battle.clashSummary?.trim()) &&
  Boolean(
    battle.performanceAnalysis?.length &&
      battle.performanceAnalysis.every(
        (analysis) => analysis.overview.trim() && (battle.theme === "gzone" || analysis.lyricalThemes.trim()),
      ),
  );

export const hasBattlePage = (battle: Battle): boolean =>
  battle.battlePageEnabled === true || hasCompletedBattleAnalysis(battle);
