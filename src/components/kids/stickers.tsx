"use client";

import Link from "next/link";
import { useApp, useProfile } from "@/hooks/use-app";
import { itemHref } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { missionsFor, progressOf } from "@/lib/kids";
import { Art } from "./art";
import { KidsPage } from "./shell";
import { KofaSays } from "./ui";

export function StickerArt({ id, className }: { id: string; className?: string }) {
  return <span aria-hidden className={cn("block rotate-3 overflow-hidden rounded-[28%] border-8 border-white bg-white shadow-[0_5px_14px_rgb(59_35_64/0.3)]", className)}><Art id={id} className="w-full rounded-[22%]" /></span>;
}

/** Álbum: cada missão terminada cola uma figurinha. As que faltam aparecem só como sombra. */
export function Stickers() {
  const profile = useProfile();
  const { journey } = useApp();
  const list = missionsFor(profile).map((item) => ({ item, won: progressOf(item, journey).finished }));
  const count = list.filter((s) => s.won).length;

  return (
    <KidsPage>
      <KofaSays mood={count ? "party" : "happy"} title={count === list.length ? "Álbum completo!" : `Você tem ${count} de ${list.length} figurinhas`} text={count === list.length ? "Você fez todas as missões." : "Termine uma missão para ganhar outra."} />
      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 rounded-panel bg-sunken p-5 sm:grid-cols-3 sm:p-9 lg:grid-cols-5">
        {list.map(({ item, won }, i) => (
          <li key={item.id} className="group relative text-center">
            {won ? <StickerArt id={item.id} className={cn("mx-auto w-full max-w-40 transition-transform group-hover:scale-105", i % 2 === 1 && "-rotate-3")} /> : (
              <span aria-hidden className="relative mx-auto block w-full max-w-40 rounded-[28%] border-4 border-dashed border-primary/25 p-2">
                <span className="grid aspect-square place-items-center text-6xl font-semibold text-primary/25">?</span>
              </span>
            )}
            <h2 className="mt-3 text-lg leading-tight font-semibold"><Link href={itemHref(item)} className="after:absolute after:inset-0 after:rounded-panel">{item.title}</Link></h2>
            <p className={cn("text-base", won ? "text-support-dark" : "text-muted")}>{won ? "É sua!" : "Ainda falta"}</p>
          </li>
        ))}
      </ul>
    </KidsPage>
  );
}
