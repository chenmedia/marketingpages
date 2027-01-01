import "server-only";
import { unstable_cache } from "next/cache";
import { createAnonClient } from "@/lib/supabase/anon";

export const STATS_TAG = "stats";

export type SiteStat = {
  id: number;
  value: string;
  caption_no: string;
  caption_en: string;
  sort_order: number;
};

export type SiteStatsResult = {
  /** false når Supabase ikke er satt opp eller lesingen feilet. */
  available: boolean;
  rows: SiteStat[];
};

/*
  Statistikkflisene over kalenderen. Samme mønster som getAgenda: anon-klient
  uten cookies, fordi unstable_cache ikke kan lese cookies, og kaster aldri.
  Anon ser bare synlige rader. En skjult flis mangler derfor i listen.
*/
export const getSiteStats = unstable_cache(
  async (): Promise<SiteStatsResult> => {
    const sb = createAnonClient();
    if (!sb) return { available: false, rows: [] };

    const { data, error } = await sb
      .from("site_stats")
      .select("id, value, caption_no, caption_en, sort_order")
      .eq("is_visible", true)
      .order("sort_order");

    if (error) {
      console.error("[stats] site_stats feilet:", error.message);
      return { available: false, rows: [] };
    }
    return { available: true, rows: data ?? [] };
  },
  ["site-stats-v2"],
  { tags: [STATS_TAG], revalidate: 3600 }
);
