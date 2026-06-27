/**
 * HOOK: useScrolled
 * ---------------------------------------------------------------------------
 * Retorna `true` quando a pagina ja foi rolada alem de um limite (threshold).
 * Usado pelo Header para alternar entre transparente e solido com sombra.
 *
 * Responsabilidade unica: isolar a logica de scroll para fora do componente.
 */
import { useEffect, useState } from "react";

export function useScrolled(threshold = 20): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);

    onScroll(); // checa o estado inicial (ex.: reload no meio da pagina)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
