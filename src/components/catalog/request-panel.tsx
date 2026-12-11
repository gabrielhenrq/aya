"use client";

import { CalendarCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { actions } from "@/config/actions";
import { useApp } from "@/hooks/use-app";
import { formatDay, formatSession, isUpcoming } from "@/lib/dates";
import type { ActionId, Bookable } from "@/types";
import { RequestDialogs, type RequestDialog } from "./request-dialogs";

/** Botão de pedido ou, depois do envio, o resumo com opção de cancelar. */
export function RequestPanel({ item, action }: { item: Bookable; action: ActionId }) {
  const { requests } = useApp();
  const [dialog, setDialog] = useState<RequestDialog>(null);
  const copy = actions[action];
  const request = requests.find((r) => r.itemId === item.id);

  return (
    <>
      {request ? (
        <div className="space-y-4">
          <div className="rounded-control bg-support-dark p-4 text-surface">
            <p className="flex items-center gap-2 font-bold"><CalendarCheck aria-hidden className="size-5 shrink-0 text-accent" />{copy.registered}</p>
            {request.slot && <p className="mt-2">{!isUpcoming(request.slot) && "Já passou: "}{formatSession(request.slot)}</p>}
            {request.choice && <p className="mt-1">{request.choice}</p>}
            <p className="mt-1 text-sm break-words text-surface/85">Em {formatDay(request.createdAt)}, contato {request.contact}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold">O que aconteceria em um pedido real</h3>
            <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-muted">{copy.next.map((n) => <li key={n}>{n}</li>)}</ol>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setDialog("cancel")}>Cancelar {copy.name.toLowerCase()}</Button>
        </div>
      ) : <Button className="w-full" onClick={() => setDialog("form")}>{copy.cta}</Button>}

      <RequestDialogs item={item} action={action} dialog={dialog} onClose={() => setDialog(null)} />
    </>
  );
}
