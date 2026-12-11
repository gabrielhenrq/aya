import { Check, ChevronDown } from "lucide-react";
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const control =
  "w-full min-h-12 rounded-control border bg-surface px-3.5 text-base text-primary placeholder:text-muted/70 transition-colors hover:border-primary/50";

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
}

function Wrapper({ id, label, hint, error, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      {children}
      {(error || hint) && (
        <p id={`${id}-note`} className={cn("text-sm", error ? "font-medium text-danger" : "text-muted")}>{error ?? hint}</p>
      )}
    </div>
  );
}

const aria = (id: string, { hint, error }: FieldProps) => ({
  id,
  "aria-invalid": !!error,
  "aria-describedby": hint || error ? `${id}-note` : undefined,
});

export function Input({ label, hint, error, className, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} hint={hint} error={error}>
      <input {...aria(id, { label, hint, error })} className={cn(control, error ? "border-danger" : "border-line", className)} {...props} />
    </Wrapper>
  );
}

export function Textarea({ label, hint, error, ...props }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} hint={hint} error={error}>
      <textarea {...aria(id, { label, hint, error })} className={cn(control, "py-3", error ? "border-danger" : "border-line")} {...props} />
    </Wrapper>
  );
}

export function Select({
  label, hint, error, options, placeholder, ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[]; placeholder?: string }) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <select {...aria(id, { label, hint, error })} className={cn(control, "appearance-none pr-10", error ? "border-danger" : "border-line")} {...props}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-muted" />
      </div>
    </Wrapper>
  );
}

export function Checkbox({ label, error, ...props }: { label: ReactNode; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-base leading-snug">
        <input type="checkbox" className="peer sr-only" aria-invalid={!!error} {...props} />
        <span className={cn(
          "grid size-6 shrink-0 place-items-center rounded-md border bg-surface text-transparent transition-colors peer-checked:border-secondary peer-checked:bg-secondary peer-checked:text-surface peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-secondary",
          error ? "border-danger" : "border-primary/40",
        )}>
          <Check aria-hidden className="size-4" strokeWidth={3} />
        </span>
        <span>{label}</span>
      </label>
      {error && <p className="mt-1.5 text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}

interface ChoiceProps {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  hint?: string;
  checked: boolean;
  onChange(): void;
}

/** Opção selecionável: linha inteira clicável, com input nativo por baixo. */
export function Choice({ type, name, label, hint, checked, onChange }: ChoiceProps) {
  return (
    <label className={cn(
      "flex min-h-14 cursor-pointer items-center gap-3 rounded-control border px-4 py-3 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary",
      checked ? "border-primary bg-primary text-surface" : "border-line bg-surface hover:border-primary/60",
    )}>
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span className="flex-1">
        <span className="block font-semibold">{label}</span>
        {hint && <span className={cn("block text-sm", checked ? "text-surface/80" : "text-muted")}>{hint}</span>}
      </span>
      <Check aria-hidden className={cn("size-5 shrink-0 text-accent transition-opacity", checked ? "opacity-100" : "opacity-0")} strokeWidth={3} />
    </label>
  );
}

/** Versão compacta para filtros. */
export function Chip({ active, className, ...props }: { active: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-pressed={active} className={cn(
      "min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
      active ? "border-primary bg-primary text-surface" : "border-line bg-surface hover:border-primary/60",
      className,
    )} {...props} />
  );
}
