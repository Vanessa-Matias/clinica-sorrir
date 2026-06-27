/**
 * TIPOS COMPARTILHADOS (contratos da aplicação)
 * ---------------------------------------------------------------------------
 * Centralizar as interfaces aqui aplica o "I" e o "D" do SOLID:
 * os componentes dependem destes contratos (abstrações), não de dados
 * concretos espalhados pelo código.
 */
import type { LucideIcon } from "lucide-react";

/** Item de serviço exibido nos cards da seção "Serviços". */
export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  details?: string[];
  image?: string;
}

/** Membro da equipe exibido na seção "Nossa Equipe". */
export interface TeamMember {
  name: string;
  role?: string;
  cro?: string;
  photo?: string;
}

/** Link de navegação do header/footer. */
export interface NavLink {
  label: string;
  href: string;
}
