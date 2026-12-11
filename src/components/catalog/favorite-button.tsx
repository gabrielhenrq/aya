"use client";

import { Bookmark } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { useApp } from "@/hooks/use-app";
import { cn } from "@/lib/cn";
import type { CatalogItem } from "@/types";

export function FavoriteButton({ item, withLabel }: { item: CatalogItem; withLabel?: boolean }) {
  const { favorites, toggleFavorite } = useApp();
  const toast = useToast();
  const saved = favorites.includes(item.id);
  return (
    <button type="button" aria-pressed={saved} aria-label={withLabel ? undefined : `Salvar ${item.title}`}
      onClick={() => { toggleFavorite(item.id); toast(saved ? "Removido dos salvos." : "Salvo em Minha jornada."); }}
      className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-control px-3 font-semibold hover:bg-primary/8">
      <Bookmark aria-hidden className={cn("size-5", saved && "fill-secondary text-secondary")} />
      {withLabel && (saved ? "Salvo" : "Salvar")}
    </button>
  );
}
