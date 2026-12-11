"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { pillarById } from "@/config/pillars";
import { useProfile } from "@/hooks/use-app";
import { itemHref, searchItems, visibleItems } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { partnerHref, searchPartners, visiblePartners } from "@/lib/partners";

export function SearchBox({ className }: { className?: string }) {
  const router = useRouter();
  const profile = useProfile();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLFormElement>(null);

  const term = query.trim();
  const results = term.length > 1 ? searchItems(visibleItems(profile), term) : [];
  const partners = term.length > 1 ? searchPartners(visiblePartners(profile), term) : [];
  const close = () => { setOpen(false); setQuery(""); };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!term) return;
    router.push(`/explorar?q=${encodeURIComponent(term)}`);
    close();
  };

  return (
    <form ref={root} role="search" onSubmit={submit} className={cn("relative", className)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
      <input type="search" aria-label="Buscar na plataforma" placeholder="Buscar cursos, vagas, pessoas" value={query}
        onFocus={() => setOpen(true)} onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        className="min-h-11 w-full rounded-control border border-line bg-surface pr-3 pl-11 text-base placeholder:text-muted hover:border-primary/50" />
      {open && term.length > 1 && (
        <div className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-panel bg-surface shadow-float">
          {results.length + partners.length === 0 && <p className="p-4 text-muted">Nada encontrado para “{term}”. Tente uma palavra mais ampla.</p>}
          <ul>
            {results.slice(0, partners.length ? 3 : 5).map((i) => (
              <li key={i.id}>
                <Link href={itemHref(i)} onClick={close} className="block px-4 py-3 text-left hover:bg-sunken focus-visible:-outline-offset-3">
                  <span className="block font-semibold">{i.title}</span>
                  <span className="text-sm text-muted">{i.kind} em {pillarById[i.pillar].label}</span>
                </Link>
              </li>
            ))}
            {partners.slice(0, 3).map((p) => (
              <li key={p.id}>
                <Link href={partnerHref(p)} onClick={close} className="block px-4 py-3 text-left hover:bg-sunken focus-visible:-outline-offset-3">
                  <span className="block font-semibold">{p.title}</span>
                  <span className="text-sm text-muted">{p.role}, em Apoios</span>
                </Link>
              </li>
            ))}
          </ul>
          {results.length > 0 && <button type="submit" className="w-full border-t border-line px-4 py-3 text-left font-semibold text-secondary hover:bg-sunken">{results.length === 1 ? "Ver resultado em Explorar" : `Ver os ${results.length} resultados`}</button>}
        </div>
      )}
    </form>
  );
}
