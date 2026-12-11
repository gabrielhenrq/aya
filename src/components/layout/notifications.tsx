"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DemoTag } from "@/components/ui/display";
import { notificationsFor } from "@/lib/notifications";
import { useApp, useProfile } from "@/hooks/use-app";

export function Notifications() {
  const profile = useProfile();
  const { readNotifications, markNotificationsRead } = useApp();
  const [open, setOpen] = useState(false);
  const items = notificationsFor(profile);
  const unread = items.filter((n) => !readNotifications.includes(n.id));

  return (
    <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button type="button" aria-expanded={open} aria-label={`Notificações, ${unread.length} não lidas`} onClick={() => setOpen(!open)} className="relative grid size-11 place-items-center rounded-control hover:bg-primary/8">
        <Bell aria-hidden className="size-5" />
        {unread.length > 0 && <span aria-hidden className="absolute top-2 right-2 size-2.5 rounded-full border-2 border-background bg-secondary" />}
      </button>
      {open && (
        <div tabIndex={-1} className="absolute -right-12 mt-2 w-80 max-w-[calc(100vw-2.5rem)] animate-enter overflow-hidden rounded-panel bg-surface shadow-float outline-none">
          <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
            <h2 className="font-bold">Notificações</h2>
            {unread.length > 0 && <button type="button" onClick={() => markNotificationsRead(items.map((n) => n.id))} className="text-sm font-semibold text-secondary hover:underline">Marcar como lidas</button>}
          </div>
          <ul>
            {items.map((n) => (
              <li key={n.id}>
                <Link href={n.href} onClick={() => { markNotificationsRead([n.id]); setOpen(false); }} className="flex gap-3 px-4 py-3 hover:bg-sunken focus-visible:-outline-offset-3">
                  <span aria-hidden className={`mt-2 size-2 shrink-0 rounded-full ${unread.includes(n) ? "bg-secondary" : "bg-transparent"}`} />
                  <span><span className="block font-semibold">{n.title}</span><span className="text-sm text-muted">{n.detail}</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-line px-4 py-3"><DemoTag>Avisos de demonstração</DemoTag></div>
        </div>
      )}
    </div>
  );
}
