import type { Metadata } from "next";
import { KidsHelp } from "@/components/kids/help";

export const metadata: Metadata = { title: "Ajuda" };

export default function Page() {
  return <KidsHelp />;
}
