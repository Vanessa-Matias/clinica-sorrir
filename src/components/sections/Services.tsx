/**
 * SECTION: Services / Servicos
 * ---------------------------------------------------------------------------
 * Grid de cards. A secao apenas itera sobre os dados (services) e delega a
 * renderizacao de cada item ao ServiceCard. Adicionar servico = editar o
 * array em data/services.ts (Open/Closed).
 */
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <section
      id="servicos"
      // min-h-screen + snap-start: a secao ocupa uma tela e vira ponto de encaixe.
      className="flex min-h-screen snap-start flex-col justify-center bg-white py-20 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Nossos Serviços"
            title={
              <>
                Tratamentos completos para o seu{" "}
                <span className="italic text-brand">sorriso</span>
              </>
            }
            subtitle="Uma estrutura moderna e uma equipe especializada para cuidar de cada detalhe da sua saúde bucal."
          />
        </Reveal>

        <div className="mt-14 grid gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            // Atraso escalonado por indice -> efeito cascata ao rolar.
            <Reveal key={service.title} delay={i * 100} className="h-full">
              <ServiceCard service={service} index={i} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
