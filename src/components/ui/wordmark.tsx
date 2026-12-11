import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/** Logo provisória: quatro tiras, uma por pilar, e o nome. */
export function Wordmark({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight", className)}>
      <span aria-hidden className="flex h-6 items-end gap-[3px]">
        <i className="h-3 w-[5px] bg-secondary" /><i className="h-5 w-[5px] bg-accent" />
        <i className="h-6 w-[5px] bg-support" /><i className="h-4 w-[5px] bg-current" />
      </span>
      <span className={cn(compact && "sr-only lg:not-sr-only")}>{site.name}</span>
    </span>
  );
}
