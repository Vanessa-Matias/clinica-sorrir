/**
 * DADOS: Servicos oferecidos.
 * ---------------------------------------------------------------------------
 * Lista 100% orientada a dados. Para adicionar/remover um servico, basta
 * editar este array — os componentes se atualizam sozinhos (Open/Closed).
 *
 * >>> COMO ADICIONAR UM NOVO CARD DE SERVICO <<<
 *   1. Escolha um icone em https://lucide.dev/icons e adicione o nome dele
 *      na lista de "import" logo abaixo (ex.: Activity, Heart, Pill...).
 *   2. Copie o bloco "MODELO" comentado no final do array, cole, remova os
 *      "//" e preencha icon / title / description / details.
 *   O grid se ajusta sozinho a quantidade de cards (1, 2, 3, 6, 9...).
 *
 *   - description : texto CURTO que aparece no card.
 *   - details     : paragrafos da TELA de detalhe (abre no "Saber mais").
 *                   Escreva quantos quiser, cada um entre aspas e separados por
 *                   virgula. Se nao quiser detalhe, pode apagar/omitir.
 *
 *   ⚠️ Os textos de "details" abaixo sao um rascunho. Revise-os com a Dra.
 *      antes de publicar, para garantir que descrevem certo cada procedimento.
 */
import {
  Smile,
  Syringe,
  Sparkles,
  Stethoscope,
  ScanLine,
} from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    icon: Smile,
    title: "Aparelhos Dentários",
    description:
      "Ortodontia estética e funcional para alinhar o seu sorriso com conforto e precisão.",
    details: [
      "O tratamento ortodôntico corrige o posicionamento dos dentes e a mordida, trazendo mais harmonia ao sorriso e facilitando a higiene do dia a dia.",
      "Avaliamos cada caso para indicar a melhor opção — aparelho fixo metálico, estético ou alinhadores transparentes — e acompanhamos de perto cada etapa até o resultado final.",
    ],
    // Foto opcional (aparece ao lado do texto no desktop). Troque ou apague.
    image:
      "/fotos/aparelho.jpg",
  },
  {
    icon: Syringe,
    title: "Extração",
    description:
      "Procedimentos seguros e indolores, incluindo extração de sisos, com técnica minimamente invasiva.",
    details: [
      "A extração é indicada quando o dente não pode ser preservado ou oferece risco à saúde bucal, como nos casos de sisos inclusos. Usamos técnica minimamente invasiva e anestesia eficaz para um procedimento tranquilo.",
      "Você recebe todas as orientações de pós-operatório para uma recuperação rápida e segura, com acompanhamento sempre que precisar.",
    ],
    image:
      "/fotos/extracao.jpg",
  },
  {
    icon: Sparkles,
    title: "Restauração",
    description:
      "Restaurações estéticas que devolvem a forma, a função e a beleza natural dos dentes.",
    details: [
      "A restauração devolve a forma, a função e a estética de dentes afetados por cáries, fraturas ou desgaste, usando materiais modernos que imitam a cor natural do dente.",
      "É um procedimento rápido e conservador, que preserva ao máximo a estrutura saudável do dente para um resultado discreto e durável.",
    ],
    image:
      "/fotos/restauracao.jpg",
  },
  {
    icon: Stethoscope,
    title: "Implante Dentário",
    description:
      "Reabilitação completa com implantes de alta tecnologia e aparência totalmente natural.",
    details: [
      "O implante repõe um ou mais dentes perdidos com aparência e funcionalidade muito próximas às de um dente natural — uma solução fixa, estável e de longa duração.",
      "Fazemos um planejamento individualizado, com exames de imagem, para garantir segurança e o melhor resultado estético em cada caso.",
    ],
    image:
      "/fotos/implante.jpg",
  },
  {
    icon: ScanLine,
    title: "Raio-X Digital",
    description:
      "Diagnóstico por imagem rápido e de baixa radiação para um planejamento preciso.",
    details: [
      "O raio-x digital permite diagnósticos precisos com baixa exposição à radiação e resultado imediato, essencial para planejar tratamentos com segurança.",
      "As imagens ficam disponíveis na hora, facilitando a explicação do seu caso e o acompanhamento da evolução do tratamento.",
    ],
    image:
      "/fotos/sobre3.jpg",
  },
  {
    icon: Sparkles,
    title: "Facetas Dentárias",
    description:
      "Lâminas de porcelana que transformam cor, forma e alinhamento para um sorriso natural e impecável.",
    details: [
      "As facetas dentárias são lâminas ultrafinas de porcelana fixadas na superfície dos dentes para corrigir cor, formato, tamanho e alinhamento, transformando o sorriso de forma discreta e duradoura.",
      "O procedimento é minimamente invasivo e o resultado é natural e esteticamente impecável, com alta resistência e coloração estável ao longo do tempo.",
    ],
    image: "/fotos/faceta.jpg",
  },

  // ⬇️⬇️⬇️ MODELO: copie este bloco, cole acima desta linha e remova os "//"
  // {
  //   icon: Heart, // nome do icone importado lá em cima
  //   title: "Nome do novo serviço",
  //   description: "Descrição curta e atraente do serviço.",
  //   details: [
  //     "Primeiro parágrafo explicando o procedimento.",
  //     "Segundo parágrafo (opcional).",
  //   ],
  //   image: "https://link-da-foto.jpg", // opcional (foto ao lado no desktop)
  // },
  // ⬆️⬆️⬆️ FIM DO MODELO
];
