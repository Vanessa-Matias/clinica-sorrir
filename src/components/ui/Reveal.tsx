/**
 * UI: Reveal
 * ---------------------------------------------------------------------------
 * Envolve qualquer conteudo e o anima suavemente quando ele entra na tela
 * (fade + leve deslize para cima). Reutilizavel em qualquer secao.
 *
 * Props:
 *  - delay: atraso em ms (use para escalonar varios itens, ex.: index * 100).
 *  - direction: de onde o conteudo desliza ("up" | "left" | "right").
 *  - className: classes extras (ex.: para virar item de grid).
 */
import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  className?: string;
}

// Estado inicial (escondido) de acordo com a direcao do deslize.
const hiddenByDirection: Record<NonNullable<RevealProps["direction"]>, string> =
  {
    up: "opacity-0 translate-y-8",
    left: "opacity-0 -translate-x-8",
    right: "opacity-0 translate-x-8",
  };

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        inView ? "translate-x-0 translate-y-0 opacity-100" : hiddenByDirection[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}
