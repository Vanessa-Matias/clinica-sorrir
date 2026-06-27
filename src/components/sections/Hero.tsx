/**
 * SECTION: Hero
 * ---------------------------------------------------------------------------
 * Mobile : logo.mobile.jpg acima do título.
 * Desktop: cadeira.jpg na coluna direita.
 */
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { palette } from "@/config/theme";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  const ctaLink = buildWhatsAppLink(
    "Olá, Sorrir! Quero agendar minha avaliação."
  );

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen snap-start flex-col justify-center overflow-hidden bg-blush pt-32 pb-20 lg:pt-40 lg:pb-28"
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% 30%, #FDF3EA 0%, #FAEADD 100%)",
      }}
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        {/* ── Coluna de texto ── */}
        <div className="text-center lg:text-left">
          {/* Logo mobile — circular, acima do título */}
          <div className="mb-8 flex justify-center lg:hidden">
            <div className="h-36 w-36 overflow-hidden rounded-full shadow-md border-4 border-blush">
              <img
                src="/fotos/logo.mobile.jpg"
                alt="Sorrir Clínica Odontológica"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Eyebrow */}
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 font-sans text-xs font-normal uppercase tracking-eyebrow text-support shadow-sm">
            <ShieldCheck size={12} color={palette.brand} />
            Clínica Odontológica • Recife/PE
          </span>

          {/* Título */}
          <h1 className="font-display font-medium leading-tight text-graphite">
            <span className="block text-4xl sm:text-5xl lg:text-7xl">
              Seu sorriso{" "}
              <span className="italic text-brand">merece o melhor.</span>
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="mx-auto mt-6 max-w-lg font-light text-base leading-relaxed text-muted lg:mx-0 lg:text-lg">
            Todas as especialidades odontológicas em um só lugar, com equipe
            especializada e atendimento humanizado para transformar o seu
            sorriso.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <Button
              href={ctaLink}
              external
              size="lg"
              className="group w-full sm:w-auto"
            >
              Agendar Avaliação
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
            <Button
              href="#servicos"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Ver Serviços
            </Button>
          </div>
        </div>

        {/* ── Coluna direita: cadeira.jpg (desktop only) ── */}
        <div className="relative hidden lg:block">
          <div
            className="absolute -right-6 -top-6 h-full w-full rounded-[2.5rem] bg-blush"
            aria-hidden="true"
          />
          <div className="relative z-10 overflow-hidden rounded-[2.5rem] shadow-2xl">
            <img
              src="/fotos/cadeira.jpg"
              alt="Consultório da Sorrir Clínica Odontológica"
              className="h-[520px] w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              loading="eager"
            />
          </div>

          {/* Card flutuante — formato suave */}
          <div className="absolute -bottom-5 left-6 z-20 flex items-center gap-2.5 rounded-xl border border-blush bg-white/90 px-4 py-3 shadow-sm backdrop-blur-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush">
              <ShieldCheck size={15} color={palette.brand} />
            </span>
            <div>
              <p className="text-xs font-medium text-graphite">
                Equipe Especializada
              </p>
              <p className="font-sans text-[10px] uppercase tracking-eyebrow text-support">
                3 dentistas dedicadas a você
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
