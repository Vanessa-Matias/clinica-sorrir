/**
 * SECTION (parte): ServiceCard
 * ---------------------------------------------------------------------------
 * Card COMPACTO e retangular de um servico:
 *   - icone pequeno A ESQUERDA;
 *   - titulo + descricao curta AO LADO do icone;
 *   - "Saber mais →" embaixo.
 *
 * O card INTEIRO e um link: ao clicar em qualquer parte (ou no "Saber mais"),
 * abre a TELA de detalhe do servico (endereco interno #servico-<posicao>).
 * Isolado para manter a secao Services enxuta (Single Responsibility).
 */
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types";
import { palette } from "@/config/theme";
import { servicoHash } from "@/lib/routes";

interface ServiceCardProps {
  service: Service;
  /** Posicao do servico na lista (define o endereco da tela de detalhe). */
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const { icon: Icon, title, description } = service;

  return (
    <a
      href={servicoHash(index)}
      className="group flex h-full flex-col rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
    >
      {/* Linha: icone (esquerda) + texto (direita) */}
      <div className="flex items-start gap-4">
        <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blush">
          <Icon size={20} color={palette.brand} />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-graphite">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-gray-500">
            {description}
          </p>
        </div>
      </div>

      {/* Chamada "Saber mais" (mt-auto cola no rodape do card) */}
      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand">
        Saber mais
        <ArrowRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </a>
  );
}
