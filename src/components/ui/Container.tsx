/**
 * UI: Container
 * ---------------------------------------------------------------------------
 * Wrapper de largura maxima centralizado, com padding lateral responsivo.
 * Evita repetir "mx-auto max-w-7xl px-6 lg:px-8" em toda secao (DRY).
 */
import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto max-w-7xl px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
