import type { Metadata } from "next";
import { ProfileView } from "@/components/dashboard/profile-view";

export const metadata: Metadata = { title: "Meu perfil" };

export default function Page() {
  return <ProfileView />;
}
