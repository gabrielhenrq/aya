import { Landmark } from "lucide-react";
import { nicheById } from "@/config/niches";
import type { NicheId } from "@/types";

/** O serviço público equivalente. Parceiros complementam esse caminho, não substituem. */
export function PublicPath({ niche }: { niche: NicheId }) {
  const { publicPath } = nicheById[niche];
  if (!publicPath) return null;
  return (
    <div className="flex gap-4 rounded-panel bg-sunken p-5 sm:p-6">
      <Landmark aria-hidden className="mt-0.5 size-6 shrink-0 text-secondary" />
      <div><h2 className="font-display text-lg font-bold">Pelo serviço público</h2><p className="mt-1 max-w-prose">{publicPath}</p></div>
    </div>
  );
}
