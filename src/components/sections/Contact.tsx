/**
 * SECTION: Contact / Contato
 * ---------------------------------------------------------------------------
 * CTA de WhatsApp + informações de contato + modal do mapa.
 */
import { useState } from "react";
import {
  MessageCircle,
  MapPin,
  Mail,
  Clock,
  MapPinned,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Modal } from "@/components/ui/Modal";
import { siteConfig } from "@/config/site.config";
import { palette } from "@/config/theme";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { buildMapsLink, buildMapsEmbed } from "@/lib/maps";

export function Contact() {
  const [mapaAberto, setMapaAberto] = useState(false);

  const whatsappLink = buildWhatsAppLink(
    "Olá, Sorrir! Gostaria de mais informações."
  );

  return (
    <section
      id="contato"
      className="flex min-h-screen snap-start flex-col justify-center bg-white py-20 lg:py-28"
    >
      <Container className="max-w-xl">
        <Reveal>
          <div className="text-center">
            <span className="font-sans text-sm font-normal uppercase tracking-eyebrow text-support">
              Contato
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium text-graphite sm:text-4xl">
              Vamos agendar uma{" "}
              <span className="italic text-brand">consulta?</span>
            </h2>
            <p className="mt-4 text-base font-light text-muted">
              Atendimento rápido e acolhedor pelo WhatsApp. Estamos prontos
              para cuidar do seu sorriso!
            </p>

            <Button
              href={whatsappLink}
              external
              variant="whatsapp"
              size="lg"
              className="mt-7"
            >
              <MessageCircle size={20} />
              Falar no WhatsApp
            </Button>

            {/* E-mail (se disponível) */}
            {siteConfig.email && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blush">
                  <Mail size={16} color={palette.brand} />
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm font-light text-muted hover:text-brand"
                >
                  {siteConfig.email}
                </a>
              </div>
            )}

            {/* Endereço + Horário — cards retangulares lado a lado */}
            <div className="mt-8 flex flex-col gap-4 text-left sm:flex-row">
              {/* Card Endereço */}
              <div className="flex flex-1 items-start gap-3 rounded-xl border border-blush bg-blush-light px-4 py-4">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                  <MapPin size={16} color={palette.brand} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-graphite">
                    Endereço
                  </p>
                  <p className="mt-0.5 text-sm font-light text-muted">
                    {siteConfig.endereco}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapaAberto(true)}
                    className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-brand transition-colors hover:text-brand-dark"
                  >
                    <MapPinned size={12} />
                    Ver no mapa
                  </button>
                </div>
              </div>

              {/* Card Horário */}
              <div className="flex flex-1 items-start gap-3 rounded-xl border border-blush bg-blush-light px-4 py-4">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                  <Clock size={16} color={palette.brand} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-graphite">
                    Horário
                  </p>
                  <p className="mt-0.5 text-sm font-light text-muted">
                    {siteConfig.horario}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Modal do mapa */}
      <Modal
        open={mapaAberto}
        onClose={() => setMapaAberto(false)}
        title="Como chegar"
      >
        <iframe
          title="Mapa da localização da clínica"
          src={buildMapsEmbed(siteConfig.endereco)}
          className="h-[300px] w-full border-0 sm:h-[420px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="min-w-0 text-xs leading-snug text-muted">
            {siteConfig.endereco}
          </p>
          <a
            href={buildMapsLink(siteConfig.endereco)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            Abrir no Google Maps
          </a>
        </div>
      </Modal>
    </section>
  );
}
