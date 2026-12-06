import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/sections/about";
import { Contact } from "@/components/site/sections/contact";
import { Faq } from "@/components/site/sections/faq";
import { Hero } from "@/components/site/sections/hero";
import { Pricing } from "@/components/site/sections/pricing";
import { Proof } from "@/components/site/sections/proof";
import { Services } from "@/components/site/sections/services";
import { Steps } from "@/components/site/sections/steps";
import { pt } from "@/content/pt";
import { BRAND, SITE_URL, WHATSAPP_NUMBER } from "@/domain/brand";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const base = pageMeta(
      "Codenes | Sites, landing pages e cardápios digitais que vendem",
      "Landing pages, sites e cardápios digitais com pedido pelo WhatsApp para pequenos negócios no Ceará. Pronto em até 7 dias.",
      "/",
    );
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: BRAND,
            url: SITE_URL,
            telephone: `+${WHATSAPP_NUMBER}`,
            areaServed: "BR",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Limoeiro do Norte",
              addressRegion: "CE",
              addressCountry: "BR",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: pt.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Steps />
      <Proof />
      <Pricing />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
