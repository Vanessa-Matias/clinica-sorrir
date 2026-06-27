/**
 * APP — Composição da página
 * ---------------------------------------------------------------------------
 * Seções: Hero → Sobre → Conheça as Profissionais → Serviços → Contato
 * Tela interna: #servico-<N> → ServiceDetails (overlay)
 */
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Team } from "@/components/sections/Team";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";
import { ServiceDetails } from "@/components/sections/ServiceDetails";
import { services } from "@/data/services";
import { SERVICO_HASH_PREFIX } from "@/lib/routes";

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const aoTrocarHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", aoTrocarHash);
    return () => window.removeEventListener("hashchange", aoTrocarHash);
  }, []);

  const servicoSelecionado = hash.startsWith(SERVICO_HASH_PREFIX)
    ? services[Number(hash.slice(SERVICO_HASH_PREFIX.length))]
    : undefined;

  return (
    <div className="font-sans">
      <Header />

      <main>
        <Hero />
        <About />
        <Team />
        <Services />
        <Contact />
      </main>

      <Footer />

      <FloatingWhatsApp />

      {servicoSelecionado && <ServiceDetails service={servicoSelecionado} />}
    </div>
  );
}
