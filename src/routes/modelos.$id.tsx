import type { ReactNode } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { CARDAPIO, CATALOGO, INSTITUCIONAL, LANDING, OFICINA } from "@/content/modelos";
import { buildServiceUrl } from "@/domain/whatsapp";
import { pageMeta } from "@/lib/seo";
import { WhatsappLink } from "@/components/site/whatsapp-link";

const TITLES: Record<string, string> = {
  landing: "Modelo de landing page",
  cardapio: "Modelo de cardápio digital",
  catalogo: "Modelo de catálogo de produtos",
  institucional: "Modelo de site institucional",
  oficina: "Modelo de site para oficina",
};

export const Route = createFileRoute("/modelos/$id")({
  loader: ({ params }) => {
    if (!(params.id in TITLES)) throw notFound();
    return params.id;
  },
  head: ({ params }) => {
    const base = pageMeta(
      `${TITLES[params.id] ?? "Modelo"} | Codenes`,
      "Modelo de demonstração fictício da Codenes.",
      `/modelos/${params.id}`,
    );
    return { ...base, meta: [...base.meta, { name: "robots", content: "noindex" }] };
  },
  component: Model,
});

function Cta({ label, subject }: { label: string; subject: string }) {
  return (
    <WhatsappLink
      href={buildServiceUrl(subject)}
      location={`modelo-${subject}`}
      className="btn-primary"
    >
      <MessageCircle size={18} /> {label}
    </WhatsappLink>
  );
}

function Cardapio() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-4xl font-extrabold">{CARDAPIO.name}</h1>
      <p className="mt-2 text-muted-foreground">{CARDAPIO.tagline}</p>
      {CARDAPIO.categories.map((c) => (
        <section key={c.title} className="mt-10" aria-label={c.title}>
          <h2 className="text-2xl font-bold text-primary">{c.title}</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {c.items.map((i) => (
              <li key={i.name} className="flex justify-between gap-4 py-4">
                <div>
                  <p className="font-semibold">{i.name}</p>
                  <p className="text-sm text-muted-foreground">{i.desc}</p>
                </div>
                <p className="font-display font-bold">{i.price}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="mt-10">
        <Cta label="Quero um cardápio assim" subject="cardápio digital" />
      </div>
    </div>
  );
}

function Catalogo() {
  return (
    <div>
      <h1 className="text-4xl font-extrabold">{CATALOGO.name}</h1>
      <p className="mt-2 text-muted-foreground">{CATALOGO.tagline}</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATALOGO.products.map((p) => (
          <li key={p.name} className="overflow-hidden rounded-2xl border border-border bg-card">
            <div
              aria-hidden
              className="grid aspect-[4/3] place-items-center bg-accent font-display text-sm font-bold text-accent-foreground"
            >
              Foto do produto
            </div>
            <div className="p-4">
              <p className="font-semibold">{p.name}</p>
              <p className="font-display text-lg font-bold text-primary">{p.price}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Cta label="Quero um catálogo assim" subject="catálogo de produtos" />
      </div>
    </div>
  );
}

function Landing() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="eyebrow">{LANDING.name}</p>
      <h1 className="mt-4 text-4xl font-extrabold md:text-6xl">{LANDING.hook}</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">{LANDING.text}</p>
      <div className="mt-8">
        <Cta label="Quero uma landing page assim" subject="landing page" />
      </div>
      <ul className="mt-14 grid gap-6 text-left md:grid-cols-3">
        {LANDING.benefits.map((b) => (
          <li key={b.title} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-bold">{b.title}</h2>
            <p className="mt-1 text-muted-foreground">{b.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Institucional() {
  return (
    <div>
      <p className="eyebrow">{INSTITUCIONAL.pages.join(" · ")}</p>
      <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">{INSTITUCIONAL.name}</h1>
      <p className="mt-3 max-w-xl text-lg text-muted-foreground">{INSTITUCIONAL.tagline}</p>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {INSTITUCIONAL.services.map((s) => (
          <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-bold">{s.title}</h2>
            <p className="mt-1 text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-2xl font-bold">Equipe</h2>
      <ul className="mt-3 space-y-1 text-muted-foreground">
        {INSTITUCIONAL.team.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">{INSTITUCIONAL.address}</p>
      <div className="mt-8">
        <Cta label="Quero um site institucional assim" subject="site institucional" />
      </div>
    </div>
  );
}

function Oficina() {
  return (
    <div>
      <h1 className="text-4xl font-extrabold md:text-5xl">{OFICINA.name}</h1>
      <p className="mt-3 max-w-xl text-lg text-muted-foreground">{OFICINA.tagline}</p>
      <h2 className="mt-10 text-2xl font-bold text-primary">Serviços</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {OFICINA.services.map((s) => (
          <li key={s} className="rounded-xl border border-border bg-card px-4 py-3 font-semibold">
            {s}
          </li>
        ))}
      </ul>
      <h2 className="mt-10 text-2xl font-bold text-primary">Horários</h2>
      <ul className="mt-3 space-y-1 text-muted-foreground">
        {OFICINA.hours.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">{OFICINA.address}</p>
      <div className="mt-8">
        <Cta label="Quero um site de oficina assim" subject="site para oficina" />
      </div>
    </div>
  );
}

const MODELS: Record<string, ReactNode> = {
  landing: <Landing />,
  cardapio: <Cardapio />,
  catalogo: <Catalogo />,
  institucional: <Institucional />,
  oficina: <Oficina />,
};

function Model() {
  const id = Route.useLoaderData();
  return (
    <>
      <div
        role="note"
        className="bg-accent py-3 text-center text-sm font-semibold text-accent-foreground"
      >
        Modelo de demonstração: nomes, produtos e valores são fictícios.
      </div>
      <div className="container-site py-12">
        <Link
          to="/"
          hash="provas"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft size={16} /> Voltar ao site
        </Link>
        {MODELS[id]}
      </div>
    </>
  );
}
