import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Servicos from "./components/Servicos";
import Processo from "./components/Processo";
import Faq from "./components/Faq";
import Contato from "./components/Contato";
import Footer from "./components/Footer";
import { site } from "./data/site";

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: "Serviços de moto frete e delivery 24h em São Paulo e Grande SP.",
    telephone: site.phoneRaw,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Jurucê, 898",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR",
      postalCode: site.cep,
    },
    openingHours: "Mo-Su 00:00-24:00",
    url: "https://www.coopstarexpress.com.br",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function App() {
  useEffect(() => {
    document.title = `Coopstar Express — Moto Frete e Delivery 24h em São Paulo`;
  }, []);

  return (
    <>
      <JsonLd />
      <a href="#inicio" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Processo />
        <Faq />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
