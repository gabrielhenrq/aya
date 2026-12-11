"use client";

import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { formatDay, formatSession, isUpcoming } from "@/lib/dates";
import { requestTarget } from "@/lib/partners";
import type { ServiceRequest } from "@/types";

/** Inscrições, candidaturas e agendamentos já feitos. */
export function RequestList({ requests }: { requests: ServiceRequest[] }) {
  return (
    <ul className="divide-y divide-line">
      {requests.map((r) => {
        const target = requestTarget(r.itemId);
        if (!target) return null;
        return (
          <li key={r.itemId} className="group relative flex gap-3 py-3.5 first:pt-0 last:pb-0">
            <CalendarDays aria-hidden className="mt-0.5 size-5 shrink-0 text-secondary" />
            <div className="min-w-0">
              <h3 className="font-bold"><Link href={target.href} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">{target.title}</Link></h3>
              {r.slot && <p>{!isUpcoming(r.slot) && "Já passou: "}{formatSession(r.slot)}</p>}
              <p className="text-sm text-muted">{target.registered} em {formatDay(r.createdAt)}{r.choice && `, ${r.choice}`}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
