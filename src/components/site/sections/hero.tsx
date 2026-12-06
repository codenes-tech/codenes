import { ArrowRight, Check } from "lucide-react";
import { pt } from "@/content/pt";
import { WhatsappLink } from "../whatsapp-link";
import { SERVICE_IMAGES } from "../service-images";
import { WHATSAPP_QUICK_URL } from "@/domain/whatsapp";

/** Visual provisório: notebook e celular com as fotos de serviço, até existir a imagem do hero. */
function HeroVisual() {
  return (
    <div className="relative rounded-3xl bg-secondary p-6 md:p-10" aria-hidden>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg">
        <div className="flex gap-1.5 border-b border-border px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
        </div>
        <img
          src={SERVICE_IMAGES["landing-pages"]}
          alt=""
          width={1600}
          height={1000}
          fetchPriority="high"
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
      <div className="absolute -bottom-4 -right-2 w-1/3 overflow-hidden rounded-2xl border-4 border-ink bg-ink shadow-xl md:-right-4">
        <img
          src={SERVICE_IMAGES["cardapio-digital"]}
          alt=""
          width={1600}
          height={1000}
          className="aspect-[9/16] w-full object-cover"
        />
      </div>
    </div>
  );
}

export function Hero() {
  const h = pt.hero;
  return (
    <section id="inicio" aria-labelledby="hero-title" className="scroll-mt-20 overflow-hidden">
      <div className="container-site grid gap-12 py-12 md:min-h-[calc(100svh-4rem)] md:grid-cols-[1.2fr_1fr] md:items-center md:py-16">
        <div>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-5 font-display text-4xl font-extrabold leading-[1.05] md:text-6xl"
          >
            {h.hook}
          </h1>
          <p className="mt-5 max-w-xl text-lg font-semibold">{h.pain}</p>
          <p className="mt-2 max-w-xl text-lg text-muted-foreground">{h.value}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsappLink href={WHATSAPP_QUICK_URL} location="hero" className="btn-primary">
              {h.ctaPrimary} <ArrowRight size={18} />
            </WhatsappLink>
            <a href="#servicos" className="btn-ghost">
              {h.ctaSecondary}
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {h.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={16} className="text-primary" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
