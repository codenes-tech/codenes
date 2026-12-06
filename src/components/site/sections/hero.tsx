import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import cardapio from "@/assets/hero/hero-cardapio.jpg";
import catalogo from "@/assets/hero/hero-catalogo.jpg";
import oficina from "@/assets/hero/hero-oficina.jpg";
import { pt } from "@/content/pt";
import { WHATSAPP_QUICK_URL } from "@/domain/whatsapp";
import { WhatsappLink } from "../whatsapp-link";

const SLIDES = [
  {
    src: cardapio,
    alt: "Cardápio digital aberto no celular em uma mesa de restaurante",
    label: "Cardápio digital",
  },
  {
    src: oficina,
    alt: "Site de oficina mecânica aberto no celular, com um carro ao fundo",
    label: "Site para oficina",
  },
  {
    src: catalogo,
    alt: "Catálogo de produtos aberto no celular dentro de uma loja",
    label: "Catálogo de produtos",
  },
];
const INTERVAL_MS = 6000;

/** Slider de fundo. Sem autoplay com `prefers-reduced-motion`; pausa com mouse ou foco. */
function useSlider(count: number) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [index, reduced, paused, count]);
  return {
    index,
    setIndex,
    go: (d: number) => setIndex((i) => (i + d + count) % count),
    setPaused,
  };
}

export function Hero() {
  const h = pt.hero;
  const s = useSlider(SLIDES.length);
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      aria-roledescription="carrossel"
      className="relative scroll-mt-20 overflow-hidden bg-ink text-ink-foreground"
      onMouseEnter={() => s.setPaused(true)}
      onMouseLeave={() => s.setPaused(false)}
      onFocus={() => s.setPaused(true)}
      onBlur={() => s.setPaused(false)}
    >
      {SLIDES.map((sl, i) => (
        <img
          key={sl.src}
          src={sl.src}
          alt={i === s.index ? sl.alt : ""}
          aria-hidden={i !== s.index}
          width={1536}
          height={864}
          fetchPriority={i === 0 ? "high" : undefined}
          loading={i === 0 ? undefined : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
            i === s.index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/60 to-ink/40 md:bg-gradient-to-r md:from-ink/90 md:via-ink/60 md:to-transparent"
      />
      <div className="container-site relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">{h.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-5 font-display text-4xl font-extrabold leading-[1.05] md:text-6xl"
          >
            {h.hook}
          </h1>
          <p className="mt-5 text-lg font-semibold">{h.pain}</p>
          <p className="mt-2 text-lg text-ink-foreground/85">{h.value}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsappLink href={WHATSAPP_QUICK_URL} location="hero" className="btn-primary">
              {h.ctaPrimary} <ArrowRight size={18} />
            </WhatsappLink>
            <a href="#servicos" className="btn-ghost">
              {h.ctaSecondary}
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-foreground/85">
            {h.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={16} className="text-primary" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex items-center gap-3 md:absolute md:bottom-8 md:right-8 md:mt-0">
          <button
            type="button"
            aria-label="Slide anterior"
            onClick={() => s.go(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink-foreground/40 bg-ink/50 text-ink-foreground backdrop-blur hover:bg-ink/80"
          >
            <ChevronLeft size={20} />
          </button>
          <div role="group" aria-label="Escolher slide" className="flex items-center gap-1">
            {SLIDES.map((sl, i) => (
              <button
                key={sl.label}
                type="button"
                aria-label={`Slide ${i + 1}: ${sl.label}`}
                aria-current={i === s.index ? "true" : undefined}
                onClick={() => s.setIndex(i)}
                className="grid h-11 w-6 place-items-center"
              >
                <span
                  className={`h-2.5 rounded-full transition-all ${
                    i === s.index ? "w-6 bg-primary" : "w-2.5 bg-ink-foreground/60"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Próximo slide"
            onClick={() => s.go(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink-foreground/40 bg-ink/50 text-ink-foreground backdrop-blur hover:bg-ink/80"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
