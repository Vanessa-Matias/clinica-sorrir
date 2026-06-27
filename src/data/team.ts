/**
 * DADOS: Equipe da Clínica Sorrir.
 * ---------------------------------------------------------------------------
 * >>> COMO ATUALIZAR <<<
 *   Edite o array abaixo. O componente Team.tsx se atualiza sozinho.
 *   - photo: arquivo em public/fotos/ ou URL. Sem foto exibe as iniciais.
 *   - cro  : número de registro no CRO-PE.
 */
import type { TeamMember } from "@/types";

export const teamMembers: TeamMember[] = [
  {
    name: "Dra. Cindy Cavalcanti",
    role: "Cirurgiã-Dentista",
    cro: "CRO-PE 00000",
    photo: "/fotos/cyd.jpg",
  },
  {
    name: "Dra. Anne Laissa Valentim",
    role: "Cirurgiã-Dentista",
    cro: "CRO-PE 16550",
    photo: "/fotos/anne.jpg",
  },
  {
    name: "Dra. Ana Flávia Araújo",
    role: "Cirurgiã-Dentista",
    cro: "CRO-PE 00000",
    photo: "/fotos/ana.jpg",
  },
];
