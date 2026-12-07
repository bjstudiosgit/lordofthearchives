"use client";

import { Share2 } from "lucide-react";

export default function ShareBattleButton({ title }: { title: string }) {
  return (
    <button
      type="button"
      aria-label="Share this battle"
      onClick={async () => {
        try {
          if (navigator.share) await navigator.share({ title, url: window.location.href });
          else await navigator.clipboard.writeText(window.location.href);
        } catch {
          /* Sharing may be cancelled. */
        }
      }}
      className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-800 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-zinc-700"
    >
      <Share2 size={16} /> Share Battle
    </button>
  );
}
