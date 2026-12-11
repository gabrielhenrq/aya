import type { Metadata } from "next";
import { ItemView } from "@/components/catalog/item-view";
import { catalog, itemById } from "@/data/catalog";

type Props = { params: Promise<{ modulo: string; item: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => catalog.map(({ pillar, id }) => ({ modulo: pillar, item: id }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: itemById.get((await params).item)?.title });

export default async function Page({ params }: Props) {
  return <ItemView id={(await params).item} />;
}
