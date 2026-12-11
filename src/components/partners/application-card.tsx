import { Clock } from "lucide-react";
import { nicheById, partnerTypes } from "@/config/niches";
import { cn } from "@/lib/cn";
import { formatDay } from "@/lib/dates";
import type { PartnerApplication } from "@/types";
import { modesLabel, PartnerAvatar } from "./partner-card";

/** Prévia do perfil de quem acabou de se cadastrar. */
export function ApplicationCard({ application: a, className }: { application: PartnerApplication; className?: string }) {
  return (
    <div className={cn("rounded-panel border-2 border-dashed border-accent bg-surface p-5 sm:p-6", className)}>
      <p className="flex items-center gap-2 text-sm font-semibold"><Clock aria-hidden className="size-4 text-secondary" />Em análise desde {formatDay(a.createdAt)}. Só você vê este perfil.</p>
      <div className="mt-4 flex items-center gap-4">
        <PartnerAvatar name={a.title} type={a.type} />
        <div className="min-w-0">
          <h3 className="text-lg leading-snug font-bold break-words">{a.title}</h3>
          <p className="break-words text-secondary">{a.role}</p>
        </div>
      </div>
      <ul className="mt-4 list-disc space-y-1 pl-5 break-words marker:text-secondary">{a.helps.map((h) => <li key={h}>{h}</li>)}</ul>
      <p className="mt-4 text-sm text-muted">{partnerTypes[a.type]} em {nicheById[a.niche].label}. {modesLabel(a.modes)}{a.place && `, ${a.place}`}.</p>
    </div>
  );
}
