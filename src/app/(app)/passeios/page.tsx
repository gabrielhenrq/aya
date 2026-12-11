import type { Metadata } from "next";
import { Outings } from "@/components/kids/outings";

export const metadata: Metadata = { title: "Passeios" };

export default function Page() {
  return <Outings />;
}
