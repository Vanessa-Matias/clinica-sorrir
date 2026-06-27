/**
 * SECTION: ServiceDetails — detalhe de um servico em TELA CHEIA
 * ---------------------------------------------------------------------------
 * Aparece sobre o site quando o visitante clica em "Saber mais" num card de
 * servico (a URL passa a terminar em #servico-<posicao>). Mostra o icone, o
 * titulo, os paragrafos explicativos (service.details) e um botao de
 * agendamento que ja inicia a conversa no WhatsApp citando o servico.
 *
 * Se o servico tiver uma FOTO (service.image), ela aparece AO LADO do texto no
 * desktop (e abaixo do texto no celular). Sem foto, o texto ocupa a largura.
 *
 * Para VOLTAR: clicar no logo / "Inicio" (vao para #inicio), no botao
 * "Voltar aos servicos" (vai para #servicos) — ou usar o menu normalmente.
 */
import { useEffect } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { palette } from "@/config/theme";
import type { Service } from "@/types";

interface ServiceDetailsProps {
  service: Service;
}

export function ServiceDetails({ service }: ServiceDetailsProps) {
  const { icon: Icon, title, description, details, image } = service;

  useEffect(() => {
    // 1. Trava a rolagem no corpo da página
    document.body.style.overflow = "hidden";
    // 2. Trava a rolagem na raiz do HTML (mata a barra lateral no Windows/Chrome)
    document.documentElement.style.overflow = "hidden";

    return () => {
      // Devolve tudo ao normal quando o usuário clicar em "Voltar"
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  // CTA contextual: a mensagem ja cita o servico escolhido.
  const agendarLink = buildWhatsAppLink(
    `Ola! Gostaria de agendar uma avaliacao de ${title}.`
  );

  // Tem foto? Usamos um layout em 2 colunas (texto | foto) no desktop.
  const temFoto = Boolean(image);

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto md:overflow-y-hidden bg-white">
      {/* Com foto, a tela fica mais larga (max-w-5xl); sem foto, mais estreita. */}
      <Container
        className={`pt-28 md:pt-40 pb-20 ${temFoto ? "max-w-5xl" : "max-w-3xl"}`}
      >
        {/* Atalho de voltar (alem do logo/menu) */}
        <a
          href="#servicos"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          <ArrowLeft size={16} />
          Voltar aos serviços
        </a>

        {/*
          Grade: no desktop com foto vira 2 colunas (texto | foto).
          Sem foto, fica em coluna unica ocupando toda a largura.
        */}
        <div
          className={`mt-8 ${
            temFoto ? "grid gap-10 lg:grid-cols-2 lg:items-center" : ""
          }`}
        >
          {/* Coluna de TEXTO */}
          <div>
            {/* Cabecalho: icone + titulo */}
            <div className="flex items-center gap-4">
              <span className="inline-flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm border border-blush">
                <Icon size={26} color={palette.brand} />
              </span>
              <h1 className="font-display text-3xl font-medium text-graphite sm:text-4xl">
                {title}
              </h1>
            </div>

            {/* Descricao curta + paragrafos detalhados */}
            <p className="mt-6 text-base leading-relaxed text-muted">
              {description}
            </p>
            {details?.map((paragrafo, i) => (
              <p key={i} className="mt-4 text-base leading-relaxed text-muted">
                {paragrafo}
              </p>
            ))}

            {/* Botao de agendamento */}
            <div className="mt-10">
              <Button href={agendarLink} external variant="whatsapp" size="lg">
                <MessageCircle size={20} />
                Agendar avaliação
              </Button>
            </div>
          </div>

          {/* Coluna da FOTO com card decorativo atrás */}
          {temFoto && (
            <div className="relative mt-4 lg:mt-0">
              {/* Card creme deslocado — mesma cor do hero */}
              <div
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-blush"
                aria-hidden="true"
              />
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-lg">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 lg:h-[380px]"
                />
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
