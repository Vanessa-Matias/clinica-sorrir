/**
 * HOOK: useInView
 * ---------------------------------------------------------------------------
 * Detecta quando um elemento entra na area visivel da tela (viewport),
 * usando a API nativa IntersectionObserver (performatica, sem libs).
 *
 * Usado para disparar animacoes de "revelar ao rolar" (scroll reveal).
 * Por padrao, revela apenas UMA vez (deixa de observar apos aparecer).
 *
 * Responsabilidade unica: isolar a logica de observacao do componente visual.
 */
import { useEffect, useRef, useState } from "react";

interface Options {
  /** Fracao do elemento visivel para disparar (0 a 1). */
  threshold?: number;
  /** Se true, anima toda vez que entra/sai. Se false (padrao), so na 1a vez. */
  repeat?: boolean;
}

export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  repeat = false,
}: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Acessibilidade: respeita quem prefere menos movimento.
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (!repeat) observer.unobserve(entry.target); // revela so uma vez
        } else if (repeat) {
          setInView(false);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, repeat]);

  return { ref, inView };
}
