/**
 * UI: Button
 * ---------------------------------------------------------------------------
 * Botao polimorfico: renderiza um <a> quando recebe `href`, ou um <button>
 * caso contrario. Centraliza as variantes visuais da marca num so lugar,
 * garantindo consistencia (e facilitando a troca de identidade visual).
 *
 * Variantes:
 *  - primary   : rose gold preenchido (CTA principal)
 *  - secondary : contorno neutro (acao secundaria)
 *  - whatsapp  : verde do WhatsApp (conversao)
 */
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "whatsapp";
type Size = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Se informado, renderiza um link <a> (com seguranca para target _blank). */
  href?: string;
  /** Abre em nova aba quando true (links externos). */
  external?: boolean;
}

// Permite passar props nativas de <button> (ex.: type, onClick) quando for botao.
type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps>;

// Classes base compartilhadas por todas as variantes.
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold " +
  "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50";

// Mapa de variantes -> classes Tailwind.
const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-md hover:bg-brand-dark",
  secondary:
    "border border-gray-300 bg-white text-gray-700 hover:border-brand hover:text-brand",
  whatsapp: "bg-whatsapp text-white shadow-md",
};

// Mapa de tamanhos -> classes Tailwind.
const sizes: Record<Size, string> = {
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-4 text-sm",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  external = false,
  ...rest
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  // Quando ha href, renderiza ancora. `rel` protege contra tabnabbing.
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
