import type { Metadata } from "next";
import { Onboarding } from "@/components/onboarding/onboarding";

export const metadata: Metadata = { title: "Criar perfil" };

export default function StartPage() {
  return <Onboarding />;
}
