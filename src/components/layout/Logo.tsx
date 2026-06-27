/**
 * LAYOUT: Logo
 * ---------------------------------------------------------------------------
 * Mobile : logo4.svg — centralizada e maior na barra de navegação.
 * Desktop: logo.hero.svg + texto "Clínica Odontológica" ao lado (pequeno/delicado).
 * Prop `inverted` → filtro para fundos escuros (rodapé).
 */
import { siteConfig } from "@/config/site.config";

interface LogoProps {
  inverted?: boolean;
}

export function Logo({ inverted = false }: LogoProps) {
  const imgFilter = inverted ? "brightness-0 invert" : "";
  const textColor = inverted ? "text-white/60" : "text-support";

  return (
    <a
      href="#inicio"
      className="flex items-center h-14 md:h-20"
    >
      {/* ── Mobile: logo4 centralizada e maior ── */}
      <img
        src="/fotos/logo4.svg"
        alt={`${siteConfig.nomeClinica} Clínica Odontológica`}
        className={`block md:hidden h-14 w-auto max-w-[200px] object-contain ${imgFilter}`}
      />

      {/* ── Desktop: logo.hero + texto delicado ao lado ── */}
      <div className="hidden md:flex items-center gap-3">
        <img
          src="/fotos/logo.hero.svg"
          alt={siteConfig.nomeClinica}
          className={`h-14 w-auto object-contain ${imgFilter}`}
        />
        <span
          className={`font-sans text-[11px] font-light leading-snug tracking-[0.18em] uppercase ${textColor}`}
        >
          Clínica<br />Odontológica
        </span>
      </div>
    </a>
  );
}
