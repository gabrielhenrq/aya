import type { Metadata } from "next";
import { Stickers } from "@/components/kids/stickers";

export const metadata: Metadata = { title: "Figurinhas" };

export default function Page() {
  return <Stickers />;
}
