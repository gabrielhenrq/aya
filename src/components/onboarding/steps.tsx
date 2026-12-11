import { Checkbox, Choice, Input, Select } from "@/components/ui/field";
import { ageGroups, audience, interestsFor, relations } from "@/config/audience";
import { site } from "@/config/site";
import type { Draft, Errors } from "./draft";

export interface StepProps {
  draft: Draft;
  errors: Errors;
  set(patch: Partial<Draft>): void;
}

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

function GroupError({ children }: { children?: string }) {
  return children ? <p role="alert" className="mt-3 font-medium text-danger">{children}</p> : null;
}

export function WelcomeStep() {
  return (
    <ul className="space-y-4 text-lg">
      <li><strong>São poucas perguntas.</strong> Elas servem para escolher o que aparece no seu painel.</li>
      <li><strong>Não pedimos documentos.</strong> Só nome, faixa etária, cidade e bairro.</li>
      <li><strong>Você continua no controle.</strong> Neste protótipo, tudo fica neste navegador e pode ser apagado quando quiser.</li>
    </ul>
  );
}

export function AccessStep({ draft, errors, set }: StepProps) {
  return (
    <fieldset>
      <legend className="sr-only">Quem está acessando a {site.name}?</legend>
      <div className="grid gap-3">
        {ageGroups.map((g) => (
          <Choice key={g} type="radio" name="ageGroup" label={audience[g].label} hint={audience[g].hint} checked={draft.ageGroup === g}
            onChange={() => draft.ageGroup !== g && set({ ageGroup: g, ageRange: "", interests: [], goals: [] })} />
        ))}
      </div>
      <GroupError>{errors.ageGroup}</GroupError>
    </fieldset>
  );
}

export function BasicsStep({ draft, errors, set }: StepProps) {
  if (!draft.ageGroup) return null;
  const child = draft.ageGroup === "crianca";
  return (
    <div className="grid gap-5">
      {child && (
        <fieldset className="grid gap-5 rounded-panel bg-sunken p-5">
          <legend className="float-left w-full font-display text-lg font-bold">Sobre você, responsável</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="Seu nome" autoComplete="name" value={draft.guardianName} error={errors.guardianName} onChange={(e) => set({ guardianName: e.target.value })} />
            <Select label="Vínculo com a criança" placeholder="Selecione" options={relations.map((r) => ({ value: r, label: r }))} value={draft.relation} error={errors.relation} onChange={(e) => set({ relation: e.target.value })} />
          </div>
          <Input label="PIN do responsável" type="password" inputMode="numeric" maxLength={4} autoComplete="off" hint="4 números. Será pedido para alterar ou apagar o perfil." value={draft.pin} error={errors.pin} onChange={(e) => set({ pin: e.target.value.replace(/\D/g, "") })} />
          <Checkbox label="Sou responsável por esta criança e vou acompanhar o uso da plataforma." checked={draft.consent} error={errors.consent} onChange={(e) => set({ consent: e.target.checked })} />
        </fieldset>
      )}
      <Input label={child ? "Nome ou apelido da criança" : "Como podemos te chamar?"} hint={child ? "Prefira o primeiro nome ou um apelido." : "Pode ser um apelido ou nome social."} maxLength={40} value={draft.name} error={errors.name} onChange={(e) => set({ name: e.target.value })} />
      <Select label="Faixa etária" placeholder="Selecione" options={audience[draft.ageGroup].ageRanges} value={draft.ageRange} error={errors.ageRange} onChange={(e) => set({ ageRange: e.target.value })} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Cidade" autoComplete="address-level2" maxLength={60} value={draft.city} error={errors.city} onChange={(e) => set({ city: e.target.value })} />
        <Input label="Bairro" autoComplete="address-level3" maxLength={60} value={draft.district} error={errors.district} onChange={(e) => set({ district: e.target.value })} />
      </div>
    </div>
  );
}

export function InterestsStep({ draft, errors, set }: StepProps) {
  if (!draft.ageGroup) return null;
  return (
    <fieldset>
      <legend className="sr-only">Interesses</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {interestsFor(draft.ageGroup).map((i) => (
          <Choice key={i.id} type="checkbox" name="interests" label={i.label} checked={draft.interests.includes(i.id)} onChange={() => set({ interests: toggle(draft.interests, i.id) })} />
        ))}
      </div>
      <GroupError>{errors.interests}</GroupError>
    </fieldset>
  );
}

export function GoalsStep({ draft, errors, set }: StepProps) {
  if (!draft.ageGroup) return null;
  return (
    <fieldset>
      <legend className="sr-only">Objetivos</legend>
      <div className="grid gap-3">
        {audience[draft.ageGroup].goals.map((g) => (
          <Choice key={g.id} type="checkbox" name="goals" label={g.label} checked={draft.goals.includes(g.id)} onChange={() => set({ goals: toggle(draft.goals, g.id) })} />
        ))}
      </div>
      <GroupError>{errors.goals}</GroupError>
    </fieldset>
  );
}

export function FinishStep({ draft }: StepProps) {
  if (!draft.ageGroup) return null;
  const { ageRanges, goals } = audience[draft.ageGroup];
  const rows = [
    ["Faixa etária", ageRanges.find((r) => r.value === draft.ageRange)?.label],
    ["Onde", `${draft.district}, ${draft.city}`],
    ["Interesses", interestsFor(draft.ageGroup).filter((i) => draft.interests.includes(i.id)).map((i) => i.label).join(", ")],
    ["Objetivos", goals.filter((g) => draft.goals.includes(g.id)).map((g) => g.label).join(", ")],
    ...(draft.ageGroup === "crianca" ? [["Responsável", `${draft.guardianName} (${draft.relation.toLowerCase()})`]] : []),
  ];
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map(([term, value]) => (
        <div key={term} className="grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr]">
          <dt className="text-muted">{term}</dt><dd className="font-medium break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
