import type { AgeGroup, InterestId, Profile } from "@/types";

export interface Draft {
  ageGroup: AgeGroup | "";
  name: string;
  ageRange: string;
  city: string;
  district: string;
  interests: InterestId[];
  goals: string[];
  guardianName: string;
  relation: string;
  pin: string;
  consent: boolean;
}

export type Errors = Partial<Record<keyof Draft, string>>;

export const emptyDraft: Draft = {
  ageGroup: "", name: "", ageRange: "", city: "", district: "", interests: [], goals: [],
  guardianName: "", relation: "", pin: "", consent: false,
};

export const stepNames = ["Boas-vindas", "Perfil de acesso", "Informações básicas", "Interesses", "Objetivos", "Tudo pronto"];

export function validate(step: number, d: Draft): Errors {
  const errors: Errors = {};
  if (step === 1 && !d.ageGroup) errors.ageGroup = "Escolha quem vai usar a plataforma.";
  if (step === 2) {
    if (d.name.trim().length < 2) errors.name = "Escreva um nome com pelo menos 2 letras.";
    if (!d.ageRange) errors.ageRange = "Selecione a faixa etária.";
    if (!d.city.trim()) errors.city = "Informe a cidade.";
    if (!d.district.trim()) errors.district = "Informe o bairro.";
    if (d.ageGroup === "crianca") {
      if (d.guardianName.trim().length < 2) errors.guardianName = "Informe o nome do responsável.";
      if (!d.relation) errors.relation = "Selecione o vínculo com a criança.";
      if (!/^\d{4}$/.test(d.pin)) errors.pin = "Crie um PIN com 4 números.";
      if (!d.consent) errors.consent = "É preciso autorizar para continuar.";
    }
  }
  if (step === 3 && !d.interests.length) errors.interests = "Escolha pelo menos um interesse.";
  if (step === 4 && !d.goals.length) errors.goals = "Escolha pelo menos um objetivo.";
  return errors;
}

export function toProfile(d: Draft): Profile {
  if (!d.ageGroup) throw new Error("Perfil de acesso ausente");
  return {
    name: d.name.trim(), ageGroup: d.ageGroup, ageRange: d.ageRange,
    city: d.city.trim(), district: d.district.trim(),
    interests: d.interests, goals: d.goals, largeText: d.ageGroup === "idoso",
    guardian: d.ageGroup === "crianca" ? { name: d.guardianName.trim(), relation: d.relation, pin: d.pin } : undefined,
  };
}
