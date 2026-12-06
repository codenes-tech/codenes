import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, ImageOff } from "lucide-react";
import { pt } from "@/content/pt";
import type { Service } from "@/content/types";
import { buildServiceUrl } from "@/domain/whatsapp";
import { SERVICE_IMAGES } from "../service-images";
import { WhatsappLink } from "../whatsapp-link";
import { SectionCta } from "./section-cta";

function ServiceImage({ s }: { s: Service }) {
  const src = SERVICE_IMAGES[s.id];
  if (!src)
    return (
      <div className="grid aspect-[16/10] w-full place-items-center bg-ink-foreground/5 text-ink-muted">
        <ImageOff aria-hidden />
      </div>
    );
  return (
    <img
      src={src}
      alt={`${s.name}: exemplo de site em notebook e celular`}
      width={1600}
      height={1000}
      loading="lazy"
      className="aspect-[16/10] w-full object-cover"
    />
  );
}

function Actions({ s, className }: { s: Service; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${className ?? ""}`}>
      <WhatsappLink
        href={buildServiceUrl(s.name)}
        location={`servico-${s.id}`}
        className="btn-primary !px-5 !py-3 text-sm"
      >
        Pedir orçamento
      </WhatsappLink>
      {s.model && (
        <Link
          to="/modelos/$id"
          params={{ id: s.model }}
          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Ver modelo <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-ink-foreground/15 transition hover:-translate-y-0.5 hover:shadow-xl">
      <ServiceImage s={s} />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-xl font-bold">{s.name}</h3>
        <p className="text-sm text-ink-muted">{s.tagline}</p>
        <ul className="space-y-2 text-sm">
          {s.includes.slice(0, 3).map((x) => (
            <li key={x} className="flex gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {x}
            </li>
          ))}
        </ul>
        <Actions s={s} className="mt-auto pt-2" />
      </div>
    </article>
  );
}

function SecondaryCard({ s }: { s: Service }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-ink-foreground/15 transition hover:-translate-y-0.5 hover:shadow-xl md:grid-cols-[1fr_2fr]">
      <ServiceImage s={s} />
      <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary">
            Modelo pronto
          </span>
          <h3 className="mt-3 text-xl font-bold">{s.name}</h3>
          <p className="mt-1 text-sm text-ink-muted">{s.tagline}</p>
        </div>
        <Actions s={s} className="shrink-0" />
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
          {main.map((s) => (
            <ServiceCard key={s.id} s={s} />
          ))}
        </div>
        <div className="mt-6 space-y-6">
          {secondary.map((s) => (
            <SecondaryCard key={s.id} s={s} />
          ))}
        </div>
        <SectionCta location="servicos" text="Não achou o que precisa? Conte seu caso." />
      </div>
    </section>
  );
}
