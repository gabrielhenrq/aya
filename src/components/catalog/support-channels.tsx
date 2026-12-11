import { Phone } from "lucide-react";
import { supportChannels } from "@/data/support-channels";

export function SupportChannels() {
  return (
    <section aria-labelledby="canais" className="rounded-panel bg-support-dark p-5 text-surface sm:p-8">
      <h2 id="canais" className="title-section">Telefones públicos</h2>
      <p className="mt-1 text-surface/85">Estes serviços são reais e atendem em todo o Brasil.</p>
      <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
        {supportChannels.map((c) => (
          <li key={c.number} className="border-t border-surface/25">
            <a href={`tel:${c.number}`} className="group flex items-center gap-4 py-4 focus-visible:outline-accent">
              <span className="w-16 font-display text-3xl font-extrabold text-accent">{c.number}</span>
              <span className="flex-1"><span className="block font-bold group-hover:underline">{c.name}</span><span className="text-sm text-surface/85">{c.detail}</span></span>
              <Phone aria-hidden className="size-5 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
