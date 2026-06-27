/**
 * MAPS HELPER
 * ---------------------------------------------------------------------------
 * Gera um link para abrir um endereco diretamente no Google Maps.
 * Responsabilidade unica: dado um endereco em texto, devolver a URL segura.
 *
 * Usa a API oficial de URLs do Google Maps (search), que funciona em
 * qualquer dispositivo (abre o app no celular ou o site no desktop).
 */
import { sanitizeText } from "@/lib/security";

export function buildMapsLink(address: string): string {
  const query = encodeURIComponent(sanitizeText(address));
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

/**
 * Gera a URL do mapa EMBUTIDO (para usar dentro de um <iframe>), permitindo
 * mostrar o mapa em um modal SEM o usuario sair do site. O "&output=embed" e o
 * truque oficial que dispensa chave de API para um mapa simples de localizacao.
 */
export function buildMapsEmbed(address: string): string {
  const query = encodeURIComponent(sanitizeText(address));
  return `https://www.google.com/maps?q=${query}&output=embed`;
}
