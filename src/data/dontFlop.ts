import data from "./dontFlopData.json";
import views from "./archiveVideoViews.json";
import { dontFlopClashData, getDontFlopClashData } from "./dontFlopClashData";

export * from "./dontFlopClashData";

export const dontFlopBattles = data.map((battle) => {
  const clashRecord = dontFlopClashData[battle.slug];
  return {
    ...battle,
    views: (views as Record<string, number>)[battle.videoId],
    ...clashRecord,
    date: clashRecord?.date ?? battle.date,
  };
});

export { getDontFlopClashData };
