"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** <dialog> nativo: foco preso, Esc e leitura por leitor de tela sem biblioteca. */
export function Modal({ open, onClose, title, children }: { open: boolean; onClose(): void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={title}
      className="m-auto mb-0 max-h-[90dvh] w-full max-w-full overflow-y-auto rounded-t-panel bg-surface text-primary shadow-float open:animate-enter sm:mb-auto sm:max-w-xl sm:rounded-panel"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h2 className="title-section">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Fechar" className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-control hover:bg-primary/8">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
