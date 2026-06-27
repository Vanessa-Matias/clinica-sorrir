/**
 * UI: SectionHeading
 * ---------------------------------------------------------------------------
 * Cabecalho padrao das secoes: "eyebrow" (rotulo), titulo e subtitulo.
 * Reuso garante ritmo visual consistente em toda a pagina.
 */
import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Pequeno rotulo acima do titulo (ex.: "Nossos Serviços"). */
  eyebrow: string;
  /** Titulo principal (aceita JSX para destacar parte do texto). */
  title: ReactNode;
  /** Subtitulo opcional. */
  subtitle?: string;
  /** Alinhamento do bloco. */
  align?: "center" | "left";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto max-w-2xl text-center" : "text-left";

  return (
    <div className={alignment}>
      <span className="font-sans text-sm font-normal uppercase tracking-eyebrow text-support">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-medium text-graphite sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 font-light text-base text-muted">{subtitle}</p>}
    </div>
  );
}
