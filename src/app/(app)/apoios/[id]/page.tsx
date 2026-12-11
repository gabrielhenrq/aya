import type { Metadata } from "next";
import { PartnerView } from "@/components/partners/partner-view";
import { partnerById, partners } from "@/data/partners";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => partners.map(({ id }) => ({ id }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: partnerById.get((await params).id)?.title });

export default async function Page({ params }: Props) {
  return <PartnerView id={(await params).id} />;
}
