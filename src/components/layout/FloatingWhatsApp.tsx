/**
 * LAYOUT: FloatingWhatsApp
 * ---------------------------------------------------------------------------
 * Botao fixo no canto inferior direito, sempre visivel (alta conversao).
 * Possui um anel pulsante para chamar a atencao do visitante.
 */
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const link = buildWhatsAppLink(
    `Ola Dra. ${siteConfig.nomeClinica}! Gostaria de agendar uma consulta.`
  );

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform duration-300 hover:scale-110"
    >
      {/* Anel pulsante */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-40" />
      <MessageCircle size={26} className="relative z-10" />
    </a>
  );
}
