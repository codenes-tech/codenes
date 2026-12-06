import {
  ArrowUpRight,
  Building2,
  Check,
  LayoutTemplate,
  ShoppingBag,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { pt } from "@/content/pt";
import type { Service } from "@/content/types";
import { SectionCta } from "./section-cta";

const ICONS: Record<string, LucideIcon> = {
  "landing-pages": LayoutTemplate,
  "sites-institucionais": Building2,
  "cardapio-digital": UtensilsCrossed,
  "catalogo-produtos": ShoppingBag,
  oficina: Wrench,
};

function ModelLink({ s }: { s: Service }) {
  if (!s.modelUrl) return null;
  return (
    <a
      href={s.modelUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
    >
      Ver modelo <ArrowUpRight size={16} />
    </a>
  );
}

function ServiceCard({ s, index, wide }: { s: Service; index: number; wide?: boolean }) {
  const Icon = ICONS[s.id] ?? LayoutTemplate;
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-ink-foreground/15 p-6 transition hover:-translate-y-0.5 hover:shadow-xl md:p-8">
      <div className="flex items-center justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
          <Icon size={24} aria-hidden />
        </span>
        <span className="font-display text-sm font-bold text-ink-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="text-2xl font-bold">
        {s.name}
        {wide && (
          <span className="ml-3 rounded-full bg-primary/15 px-3 py-1 align-middle text-xs font-bold text-primary">
            Modelo pronto
          </span>
        )}
      </h3>
      <p className="text-ink-muted">{s.tagline}</p>
      <ul className="space-y-2 text-sm">
        {s.includes.slice(0, 3).map((x) => (
          <li key={x} className="flex gap-2">
            <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {x}
          </li>
        ))}
      </ul>
      <div className="mt-auto">
        <ModelLink s={s} />
      </div>
    </article>
  );
}

export function Services() {
  const main = pt.services.filter((s) => s.tier === "main");
  const secondary = pt.services.filter((s) => s.tier === "secondary");
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="scroll-mt-20 bg-ink text-ink-foreground"
    >
      <div className="container-site py-20">
        <p className="eyebrow">Serviços</p>
        <h2 id="servicos-title" className="mt-4 max-w-3xl text-3xl font-extrabold md:text-5xl">
          O que a Codenes faz pelo seu negócio
        </h2>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2">
          {main.map((s, i) => (
            <ServiceCard key={s.id} s={s} index={i} />
          ))}
        </div>
        <div className="mt-6 space-y-6">
          {secondary.map((s, i) => (
            <ServiceCard key={s.id} s={s} index={main.length + i} wide />
          ))}
        </div>
        <SectionCta location="servicos" text="Quer saber qual serviço serve para você?" />
      </div>
    </section>
  );
}
