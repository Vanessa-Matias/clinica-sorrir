/**
 * WHATSAPP HELPER
 * ---------------------------------------------------------------------------
 * Centraliza a montagem do link de conversa do WhatsApp (api wa.me).
 * Responsabilidade unica: dado um texto, devolver a URL segura e codificada.
 */
import { siteConfig } from "@/config/site.config";
import { digitsOnly, sanitizeText } from "@/lib/security";

/**
 * Gera um link wa.me com mensagem pre-preenchida.
 * - O numero passa por digitsOnly (defensivo).
 * - A mensagem e sanitizada e codificada com encodeURIComponent.
 *
 * @param message Texto inicial da conversa (opcional).
 */
export function buildWhatsAppLink(message = ""): string {
  const phone = digitsOnly(siteConfig.whatsapp);
  const text = encodeURIComponent(sanitizeText(message));
  return `https://wa.me/${phone}?text=${text}`;
}
