"use client";

import { GuardianGate } from "@/components/dashboard/guardian-gate";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { actions } from "@/config/actions";
import { useApp } from "@/hooks/use-app";
import type { ActionId, Bookable } from "@/types";
import { RequestForm } from "./request-form";

export type RequestDialog = "form" | "cancel" | null;

/** Janelas de enviar e cancelar um pedido. Em perfil de criança, as duas pedem o PIN do responsável. */
export function RequestDialogs({ item, action, dialog, onClose }: { item: Bookable; action: ActionId; dialog: RequestDialog; onClose(): void }) {
  const { cancelRequest } = useApp();
  const toast = useToast();
  const copy = actions[action];
  return (
    <>
      <Modal open={dialog === "form"} onClose={onClose} title={`${copy.name}: ${item.title}`}>
        {dialog === "form" && <GuardianGate reason="continuar com este pedido"><RequestForm item={item} action={action} onDone={onClose} /></GuardianGate>}
      </Modal>
      <Modal open={dialog === "cancel"} onClose={onClose} title={`Cancelar ${copy.name.toLowerCase()}?`}>
        {dialog === "cancel" && (
          <GuardianGate reason="cancelar este pedido">
            <p className="text-lg text-muted">O lugar em “{item.title}” será liberado. Dá para fazer um novo pedido depois.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="danger" onClick={() => { cancelRequest(item.id); toast("Pedido cancelado."); onClose(); }}>Cancelar pedido</Button>
              <Button variant="secondary" onClick={onClose}>Manter</Button>
            </div>
          </GuardianGate>
        )}
      </Modal>
    </>
  );
}
