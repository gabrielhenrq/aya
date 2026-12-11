import type { Metadata } from "next";
import { Suspense } from "react";
import { Directory } from "@/components/partners/directory";
import { Skeleton } from "@/components/ui/display";

export const metadata: Metadata = { title: "Apoios" };

export default function Page() {
  return <Suspense fallback={<Skeleton className="h-96" />}><Directory /></Suspense>;
}
