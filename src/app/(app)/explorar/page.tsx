import type { Metadata } from "next";
import { Suspense } from "react";
import { Explorer } from "@/components/catalog/explorer";
import { Skeleton } from "@/components/ui/display";

export const metadata: Metadata = { title: "Explorar" };

export default function Page() {
  return <Suspense fallback={<Skeleton className="h-96" />}><Explorer /></Suspense>;
}
