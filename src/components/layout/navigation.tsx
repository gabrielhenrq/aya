"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "@/components/ui/wordmark";
import { mobileNav, sidebarNav } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto border-r border-line px-3 py-6 md:flex lg:px-4">
      <Link href="/inicio" className="mx-auto mb-8 lg:mx-2"><Wordmark compact /></Link>
      <nav aria-label="Principal" className="space-y-5">
        {sidebarNav.map((group, i) => (
          <ul key={i} className={cn("space-y-1", i > 0 && "border-t border-line pt-5")}>
            {group.map(({ href, label, icon: Icon }) => {
              const active = path === href || path.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link href={href} title={label} aria-current={active ? "page" : undefined} className={cn(
                    "flex min-h-11 items-center justify-center gap-3 rounded-control px-3 font-medium transition-colors lg:justify-start",
                    active ? "bg-primary text-surface" : "hover:bg-primary/8",
                  )}>
                    <Icon aria-hidden className={cn("size-5 shrink-0", active && "text-accent")} />
                    <span className="sr-only lg:not-sr-only">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
      </nav>
    </aside>
  );
}

export function MobileNav() {
  const path = usePathname();
  return (
    <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {mobileNav.map(({ href, label, icon: Icon }) => {
          const active = path === href || path.startsWith(`${href}/`);
          return (
            <li key={href} className="min-w-0">
              <Link href={href} aria-current={active ? "page" : undefined} className={cn("flex min-h-16 flex-col items-center justify-center gap-1 text-[0.6875rem] font-semibold", active ? "text-secondary" : "text-muted")}>
                <Icon aria-hidden className="size-6" strokeWidth={active ? 2.5 : 2} />
                <span className="max-w-full truncate px-0.5">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
