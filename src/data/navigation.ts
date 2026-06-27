/**
 * DADOS: Links de navegacao (header e footer).
 * ---------------------------------------------------------------------------
 * Cada href aponta para o id de uma secao, habilitando o scroll suave.
 */
import type { NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Equipe", href: "#equipe" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
];
