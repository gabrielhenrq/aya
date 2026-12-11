import type { Metadata } from "next";
import { ModuleView } from "@/components/catalog/module-view";
import { pillarById, pillars } from "@/config/pillars";
import type { PillarId } from "@/types";

type Props = { params: Promise<{ modulo: PillarId }> };

export const dynamicParams = false;
export const generateStaticParams = () => pillars.map(({ id }) => ({ modulo: id }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: pillarById[(await params).modulo]?.label });

export default async function Page({ params }: Props) {
  return <ModuleView pillarId={(await params).modulo} />;
}
