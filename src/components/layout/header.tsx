"use client";

import { MapPin } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, Breadcrumbs } from "@/components/ui/display";
import { allNav } from "@/config/navigation";
import { itemById } from "@/data/catalog";
import { partnerById } from "@/data/partners";
import { useProfile } from "@/hooks/use-app";
import { Notifications } from "./notifications";
import { SearchBox } from "./search-box";

function greeting() {
  const hour = new Date().getHours();
  return hour < 5 || hour >= 18 ? "Boa noite" : hour < 12 ? "Bom dia" : "Boa tarde";
}

export function Header() {
  const path = usePathname();
  const profile = useProfile();
  const [, section, itemId] = path.split("/");
  const page = allNav.find((n) => n.href === `/${section}`);
  const item = itemId ? (section === "apoios" ? partnerById : itemById).get(itemId) : undefined;
  return (
    <header className="sticky top-0 z-20 bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-3 px-5 py-3 sm:px-8 sm:py-4">
        <div className="min-w-0 flex-1">
          {path === "/inicio" || !page ? (
            <p className="leading-tight">
              <span className="block font-display font-bold">{greeting()}</span>
              <span className="flex items-center gap-1 text-sm text-muted"><MapPin aria-hidden className="size-3.5 shrink-0" /><span className="truncate">{profile.district}, {profile.city}</span></span>
            </p>
          ) : <Breadcrumbs current={item?.title ?? page.label} parent={item && page} />}
        </div>
        <SearchBox className="order-last w-full sm:order-none sm:w-72 lg:w-96" />
        <Notifications />
        <Link href="/perfil" aria-label="Meu perfil" className="rounded-full"><Avatar name={profile.name} /></Link>
      </div>
    </header>
  );
}
