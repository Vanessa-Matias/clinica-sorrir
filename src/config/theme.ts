/**
 * THEME / DESIGN TOKENS
 * ---------------------------------------------------------------------------
 * Paleta de cores da marca (rose gold / rosa pastel / branco / cinza claro).
 * Esta e a UNICA fonte de verdade das cores: e consumida tanto pelo
 * tailwind.config.ts (gera classes utilitarias) quanto por qualquer codigo
 * que precise da cor em formato hex (ex.: props `fill` de icones SVG).
 *
 * >>> Para reidentificar a marca de outro cliente, altere apenas estes hex. <<<
 */
export const palette = {
  brand: "#B47D26",     // dourado - destaque, ícones, botão principal
  brandDark: "#8C6526", // dourado escuro - hover/contraste do botão
  blush: "#FAEADD",     // creme - fundo principal das seções
  blushLight: "#FDF3EA", // creme claro - brilho central do radial / fundo alternado
  graphite: "#2F281C",  // marrom escuro - títulos e texto forte
  muted: "#4A4239",     // texto secundário - parágrafos/corpo
  whatsapp: "#25D366",  // verde oficial do WhatsApp
  gold: "#B47D26",      // dourado - estrelas de avaliação
  support: "#6B6257",   // texto de apoio - eyebrow, selos, legendas
} as const;

// Tipo derivado da paleta (chaves validas de cor).
export type PaletteKey = keyof typeof palette;
