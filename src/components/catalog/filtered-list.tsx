"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/display";
import { Chip } from "@/components/ui/field";
import type { CatalogItem } from "@/types";
import { ItemList } from "./item-row";

const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, "pt-BR"));

/** Lista com filtros por tipo e formato. Só mostra filtros que existem nos itens. */
export function FilteredList({ items }: { items: CatalogItem[] }) {
  const [kind, setKind] = useState("");
  const [format, setFormat] = useState("");
  const kinds = unique(items.map((i) => i.kind));
  const formats = unique(items.map((i) => i.format));
  const shown = items.filter((i) => (!kind || i.kind === kind) && (!format || i.format === format));

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        {kinds.length > 1 && (
          <div role="group" aria-label="Filtrar por tipo" className="flex flex-wrap gap-2">
            <Chip active={!kind} onClick={() => setKind("")}>Todos os tipos</Chip>
            {kinds.map((k) => <Chip key={k} active={kind === k} onClick={() => setKind(k)}>{k}</Chip>)}
          </div>
        )}
        {formats.length > 1 && (
          <div role="group" aria-label="Filtrar por formato" className="flex flex-wrap gap-2">
            <Chip active={!format} onClick={() => setFormat("")}>Qualquer formato</Chip>
            {formats.map((f) => <Chip key={f} active={format === f} onClick={() => setFormat(f)}>{f}</Chip>)}
          </div>
        )}
      </div>
      <p role="status" className="text-muted">{shown.length === 1 ? "1 resultado" : `${shown.length} resultados`}</p>
      {shown.length ? <ItemList items={shown} /> : (
        <EmptyState title="Nada com essa combinação" text="Troque o tipo ou o formato para ver mais.">
          <Button variant="secondary" size="sm" onClick={() => { setKind(""); setFormat(""); }}>Limpar filtros</Button>
        </EmptyState>
      )}
    </div>
  );
}
