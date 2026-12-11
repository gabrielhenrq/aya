import { ChevronRight, FlaskConical } from "lucide-react";
import Link from "next/link";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" | "support" }) {
  const tones = { neutral: "bg-sunken text-primary", accent: "bg-accent text-primary", support: "bg-support-dark text-surface" };
  return <span className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-sm font-medium", tones[tone])}>{children}</span>;
}

export function DemoTag({ children = "Dados de demonstração" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted">
      <FlaskConical aria-hidden className="size-4 shrink-0" /> {children}
    </span>
  );
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  return (
    <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center rounded-full bg-primary font-display text-sm font-bold text-accent", className)}>
      {initials}
    </span>
  );
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-panel bg-surface p-5 sm:p-6", className)} {...props} />;
}

export function Progress({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="flex gap-1">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={cn("h-2 flex-1 rounded-sm transition-colors duration-300", i < value ? "bg-secondary" : "bg-primary/15")} />
      ))}
    </div>
  );
}

export function Breadcrumbs({ current, parent }: { current: string; parent?: { href: string; label: string } }) {
  return (
    <nav aria-label="Você está em">
      <ol className="flex items-center gap-1.5 text-sm">
        {[{ href: "/inicio", label: "Início" }, ...(parent ? [parent] : [])].map(({ href, label }) => (
          <li key={href} className={cn("shrink-0 items-center gap-1.5", parent && href === "/inicio" ? "hidden sm:flex" : "flex")}>
            <Link href={href} className="text-muted underline-offset-4 hover:text-primary hover:underline">{label}</Link>
            <ChevronRight aria-hidden className="size-4 text-muted" />
          </li>
        ))}
        <li aria-current="page" className="truncate font-semibold">{current}</li>
      </ol>
    </nav>
  );
}

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="title-page">{title}</h1>
        {description && <p className="mt-2 text-lg text-muted">{description}</p>}
      </div>
      {children}
    </header>
  );
}

export function SectionHeader({ title, href, linkLabel }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4">
      <h2 className="title-section">{title}</h2>
      {href && (
        <Link href={href} className="shrink-0 text-sm font-semibold text-secondary underline-offset-4 hover:underline">{linkLabel}</Link>
      )}
    </div>
  );
}

export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-panel border border-dashed border-primary/25 p-6 sm:p-8">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="max-w-prose text-muted">{text}</p>
      {children}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-panel bg-primary/8", className)} />;
}
