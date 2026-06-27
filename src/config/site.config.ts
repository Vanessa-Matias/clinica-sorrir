/**
 * SITE CONFIG
 * ---------------------------------------------------------------------------
 * Dados institucionais da Clínica Sorrir (nome, contatos, imagens, redes).
 *
 * Os campos sensíveis (WhatsApp, e-mail, endereço) são lidos de variáveis de
 * ambiente (arquivo .env), com fallback para os valores padrão abaixo.
 *
 * >>> Editar AQUI = personalizar a clínica inteira. <<<
 */

export interface SiteConfig {
  nomeClinica: string;
  especialidade: string;
  whatsapp: string; // somente dígitos, formato internacional
  email: string;
  endereco: string;
  /** Texto livre dos dias/horários de atendimento. */
  horario: string;
  /** Nome de quem assina os créditos no rodapé (autor/desenvolvedor). */
  desenvolvedor: string;
  redes: {
    instagram: string;
    facebook: string;
    linkedin: string;
  };
  imagens: {
    hero: string;
    sobre: string;
  };
  /** Conteúdo extra da seção "Sobre" exibido ao clicar em "Ver mais". */
  sobreExtra: {
    /** Parágrafos adicionais (história, missão, diferenciais). */
    paragrafos: string[];
    /** Fotos extras exibidas em galeria ao expandir. */
    galeria: string[];
  };
}

export const siteConfig: SiteConfig = {
  nomeClinica: "Sorrir",
  especialidade: "Clínica Odontológica",

  // Lidos do .env quando disponíveis; senão usam o valor padrão.
  whatsapp: import.meta.env.VITE_WHATSAPP ?? "5581984131010",
  email: import.meta.env.VITE_EMAIL ?? "",
  endereco:
    import.meta.env.VITE_ENDERECO ??
    "Rua Apulcro de Assunção, 620 - San Martin, Recife/PE",

  horario: "Segunda a sábado: 8h às 18h",

  desenvolvedor: "Vanessa Matias",

  redes: {
    // TODO: atualizar com o @ oficial da clínica quando receber
    instagram: "https://www.instagram.com/sorrirclinica_/",
    facebook: "https://facebook.com/",
    linkedin: "https://www.linkedin.com/",
  },

  imagens: {
    // Cadeira de consultório odontológico (imagem padrão até chegarmos fotos reais)
    hero: "https://images.unsplash.com/photo-1588776814546-1ffdd6db1cd4?auto=format&fit=crop&w=900&q=80",
    sobre: "/fotos/cadeira.jpg",
  },

  sobreExtra: {
    paragrafos: [
      "A Sorrir Clínica Odontológica nasceu com um propósito claro: oferecer atendimento completo e humanizado para transformar sorrisos e melhorar a qualidade de vida de cada paciente. Nossa estrutura moderna e equipe especializada estão prontas para cuidar de você e de toda a sua família.",
      "Acreditamos que um sorriso saudável vai muito além da estética — ele transforma a autoestima, a saúde e a vida das pessoas. Por isso, investimos em tecnologia de ponta e em uma equipe que se atualiza constantemente para garantir os melhores resultados.",
      "Localizada em Recife/PE, nossa clínica oferece todas as especialidades odontológicas em um só lugar, com atendimento de segunda a sábado para encaixar na sua rotina.",
    ],
    // PLACEHOLDER: substituir por fotos reais da clínica antes de publicar
    galeria: [
      "/fotos/dente.jpg",
      "/fotos/faceta.jpg",
    ],
  },
};
