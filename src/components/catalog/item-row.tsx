"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { Pattern } from "@/components/ui/pattern";
import { actions } from "@/config/actions";
import { pillarById } from "@/config/pillars";
import { useApp } from "@/hooks/use-app";
import { itemHref } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { closingDay } from "@/lib/dates";
import type { CatalogItem } from "@/types";
import { FavoriteButton } from "./favorite-button";

/** Linha de catálogo. O título leva aos detalhes; a área toda é clicável. */
export function ItemRow({ item, note }: { item: CatalogItem; note?: string }) {
  const { requests, supports } = useApp();
  const registered = item.action && requests.some((r) => r.itemId === item.id);
  const supporters = item.support && item.support.base + (supports.includes(item.id) ? 1 : 0);
  return (
    <li className="group relative flex items-start gap-4 border-t border-line py-4 first:border-t-0">
      <span aria-hidden className={cn("mt-1 size-12 shrink-0 overflow-hidden rounded-md", pillarById[item.pillar].panel)}><Pattern pillar={item.pillar} size={24} /></span>
      <div className="min-w-0 flex-1">
        <h3 className="text-lg leading-snug font-bold">
          <Link href={itemHref(item)} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">{item.title}</Link>
        </h3>
        <p className="mt-0.5 text-muted">{item.summary}</p>
        <p className="mt-1.5 text-sm font-medium">{item.kind}, {item.format.toLowerCase()}, {item.effort.toLowerCase()}</p>
        {item.pay && <p className="text-sm">{item.pay}</p>}
        {registered && item.action ? (
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-support-dark"><Check aria-hidden className="size-4" strokeWidth={3} />{actions[item.action].registered}</p>
        ) : item.closesInDays ? <p className="mt-1 text-sm font-semibold text-secondary">Inscrições até {closingDay(item.closesInDays)}</p> : null}
        {supporters && <p className="mt-1 text-sm font-semibold text-secondary">{supporters} apoios</p>}
        {note && <p className="text-sm text-muted">{note}</p>}
      </div>
      <div className="relative z-10"><FavoriteButton item={item} /></div>
    </li>
  );
}

export function ItemList({ items, note }: { items: CatalogItem[]; note?: (item: CatalogItem) => string | undefined }) {
  return <ul>{items.map((i) => <ItemRow key={i.id} item={i} note={note?.(i)} />)}</ul>;
}
