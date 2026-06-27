/**
 * LAYOUT: Footer / Rodape
 * ---------------------------------------------------------------------------
 * Encerra a pagina com logo, links rapidos, redes sociais e copyright.
 */
import { Instagram } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { navLinks } from "@/data/navigation";
import { siteConfig } from "@/config/site.config";

// Ano calculado uma unica vez na renderizacao.
const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-graphite">
      <Container className="py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <Logo inverted />

          {/* Links rapidos */}
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Redes sociais */}
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.redes.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-gray-400">
            © {currentYear} {siteConfig.desenvolvedor} — Todos os direitos
            reservados. CRO ficticio para fins de demonstracao.
          </p>
        </div>
      </Container>
    </footer>
  );
}
