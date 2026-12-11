import type { CatalogItem } from "@/types";
import { comunidade } from "./comunidade";
import { educacao } from "./educacao";
import { oportunidades } from "./oportunidades";
import { redeDeApoio } from "./rede-de-apoio";

/**
 * DADOS DE DEMONSTRAÇÃO. Organizações, vagas, pessoas, locais, valores e números são fictícios.
 * Os guias citam regras públicas reais (cotas, BPC, Cadastro Único) e precisam de revisão periódica.
 * Na integração com o Supabase, esta lista vira a tabela `catalog_items`.
 */
export const catalog: CatalogItem[] = [...educacao, ...oportunidades, ...redeDeApoio, ...comunidade];

export const itemById = new Map(catalog.map((item) => [item.id, item]));
