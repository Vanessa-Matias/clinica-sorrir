/**
 * SECTION: About / Sobre a Clínica
 * ---------------------------------------------------------------------------
 * Apresentação institucional da Sorrir: missão e diferenciais.
 */
import {
  Smile,
  Clock,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site.config";
import { palette } from "@/config/theme";

interface Diferencial {
  icon: LucideIcon;
  title: string;
  text: string;
}

const diferenciais: Diferencial[] = [
  {
    icon: Smile,
    title: "Todas as especialidades",
    text: "Um tratamento completo para você e sua família, com atendimento integral em odontologia.",
  },
  {
    icon: Clock,
    title: "Segunda a sábado",
    text: "Mais flexibilidade para cuidar do que mais importa: você.",
  },
  {
    icon: Heart,
    title: "Equipe especializada",
    text: "Três dentistas dedicadas a transformar sorrisos com carinho e tecnologia.",
  },
];

export function About() {
  return (
    <section
      id="sobre"
      className="flex min-h-screen snap-start flex-col justify-center bg-blush-light py-20 lg:py-12 overflow-hidden"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        {/* Foto */}
        <Reveal direction="left" className="relative order-2 lg:order-1">
          <div
            className="absolute -left-6 -bottom-6 h-full w-full rounded-[2.5rem] bg-blush"
            aria-hidden="true"
          />
          <div className="relative z-10 overflow-hidden rounded-[2.5rem] shadow-xl">
            <img
              src={siteConfig.imagens.sobre}
              alt="Consultório da Sorrir Clínica Odontológica"
              className="h-[360px] w-full object-cover transition-transform duration-700 ease-out hover:scale-105 lg:h-[420px]"
              loading="lazy"
            />
          </div>
        </Reveal>

        {/* Texto */}
        <Reveal direction="right" className="order-1 lg:order-2">
          <div className="text-center lg:text-left">
            <span className="font-sans text-sm font-normal uppercase tracking-eyebrow text-support">
              Sobre a Clínica
            </span>

            <h2 className="mt-3 font-display text-3xl font-medium leading-snug text-graphite sm:text-4xl">
              Cuidamos de você com{" "}
              <span className="italic text-brand">carinho e tecnologia</span>
            </h2>
          </div>

          <p className="mt-4 text-base font-light leading-relaxed text-muted">
            Aqui na{" "}
            <strong className="font-semibold text-graphite">
              Sorrir Clínica Odontológica
            </strong>
            , cuidamos de você com carinho, qualidade e tecnologia para
            transformar seu sorriso e sua vida.
          </p>

          {/* Diferenciais */}
          <div className="mt-6 space-y-4">
            {diferenciais.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                  <Icon size={20} color={palette.brand} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-graphite">
                    {title}
                  </h3>
                  <p className="text-sm font-light text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
