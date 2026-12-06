import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { pt } from "@/content/pt";
import { hasProof } from "@/content/proof";
import type { ProofItem } from "@/content/types";

function Card({ p }: { p: ProofItem }) {
  const isModel = p.kind === "modelo";
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6">
      {p.image && (
        <img
          src={p.image}
          alt={`Print de ${p.name}`}
          width={1600}
          height={1000}
          loading="lazy"
          className="-mx-6 -mt-6 mb-5 aspect-[16/10] w-[calc(100%+3rem)] max-w-none object-cover"
        />
      )}
      <p className="eyebrow">{p.segment}</p>
      <h3 className="mt-2 text-xl font-bold">{p.name}</h3>
      <p className="mt-2 flex-1 text-muted-foreground">{p.result}</p>
      {p.url &&
        (isModel ? (
          <Link
            to={p.url}
            className="mt-5 inline-flex items-center gap-2 font-semibold text-primary"
          >
            Ver modelo <ArrowUpRight size={16} />
          </Link>
        ) : (
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-primary"
          >
            Ver ao vivo <ArrowUpRight size={16} />
          </a>
        ))}
    </article>
  );
}

export function Proof() {
  if (!hasProof()) return null;
  const projects = pt.proof.items.filter((p) => p.kind === "projeto");
  const models = pt.proof.items.filter((p) => p.kind === "modelo");
  return (
    <section id="provas" aria-labelledby="provas-title" className="scroll-mt-20 bg-secondary">
      <div className="container-site py-20">
        <p className="eyebrow">Clientes e projetos</p>
        <h2 id="provas-title" className="mt-4 text-3xl font-extrabold md:text-5xl">
          Quem já confia, e modelos para você ver
        </h2>
        {projects.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <Card key={p.name} p={p} />
            ))}
          </div>
        )}
        {models.length > 0 && (
          <>
            <h3 className="mt-14 text-xl font-bold">Modelos de demonstração</h3>
            <p className="mt-1 text-muted-foreground">
              Exemplos fictícios para você ver como o seu site pode ficar.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {models.map((p) => (
                <Card key={p.name} p={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
