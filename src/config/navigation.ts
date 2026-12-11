import { Compass, Handshake, House, Route, UserRound, type LucideIcon } from "lucide-react";
import { pillars } from "./pillars";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const home: NavItem = { href: "/inicio", label: "Início", icon: House };
const explore: NavItem = { href: "/explorar", label: "Explorar", icon: Compass };
/** Diretório de profissionais e empresas. Não é um pilar: atende todos eles. */
const partners: NavItem = { href: "/apoios", label: "Apoios", icon: Handshake };
const journey: NavItem = { href: "/jornada", label: "Minha jornada", icon: Route };
const profile: NavItem = { href: "/perfil", label: "Meu perfil", icon: UserRound };
const modules: NavItem[] = pillars.map(({ id, label, icon }) => ({ href: `/${id}`, label, icon }));

export const sidebarNav: NavItem[][] = [[home, explore, partners], modules, [journey, profile]];

/** O perfil fica no retrato do topo, que também aparece no celular. */
export const mobileNav: NavItem[] = [
  home,
  explore,
  partners,
  { ...journey, label: "Jornada" },
  modules[3],
];

export const allNav = sidebarNav.flat();
