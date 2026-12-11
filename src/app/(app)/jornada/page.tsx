import type { Metadata } from "next";
import { JourneyView } from "@/components/dashboard/journey-view";

export const metadata: Metadata = { title: "Minha jornada" };

export default function Page() {
  return <JourneyView />;
}
