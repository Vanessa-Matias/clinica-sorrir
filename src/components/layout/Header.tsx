/**
 * LAYOUT: Header / Navbar
 * ---------------------------------------------------------------------------
 * Cabecalho fixo com logo, navegacao (scroll suave), CTA de agendamento e
 * menu hamburguer responsivo. A logica de "rolou a pagina?" foi extraida para
 * o hook useScrolled (Single Responsibility).
 */
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { navLinks } from "@/data/navigation";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { useScrolled } from "@/hooks/useScrolled";

export function Header() {
  const [open, setOpen] = useState(false); // menu mobile aberto?
  const scrolled = useScrolled(20); // header solido apos rolar?

  // Mensagem padrao do CTA de agendamento.
  const agendarLink = buildWhatsAppLink(
    "Olá! Gostaria de agendar uma consulta na Sorrir Clínica Odontológica."
  );

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-md backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <Logo />

        {/* Navegacao desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <div className="hidden lg:block">
          <Button href={agendarLink} external>
            Agendar Consulta
          </Button>
        </div>

        {/* Botao hamburguer (mobile) */}
        <button
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="text-brand lg:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </Container>

      {/* Menu mobile (dropdown) */}
      {open && (
        <div className="border-t border-gray-100 bg-white px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)} // fecha ao navegar
                  className="block text-base font-medium text-gray-700 transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <Button
                href={agendarLink}
                external
                size="lg"
                className="w-full"
              >
                Agendar Consulta
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
