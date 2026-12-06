import { ArrowUpRight } from "lucide-react";
import { pt } from "@/content/pt";
import { hasProof } from "@/content/proof";
import type { ProofItem } from "@/content/types";

function Card({ p }: { p: ProofItem }) {
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-4">
        {p.logo ? (
          <img src={p.logo} alt={`Logo ${p.name}`} width={48} height={48} className="h-12 w-12" />
        ) : (
          <span
            aria-hidden
            className="grid h-12 w-12 place-items-center rounded-full bg-accent font-display text-lg font-extrabold text-accent-foreground"
          >
            {p.name.slice(0, 1)}
          </span>
        )}
        <div>
          <h3 className="text-xl font-bold">{p.name}</h3>
          <p className="text-sm text-muted-foreground">{p.segment}</p>
        </div>
        <span className="ml-auto rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
          {p.status}
        </span>
      </div>
      <p className="mt-4 flex-1 text-muted-foreground">{p.result}</p>
      {p.url && (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
        >
          Ver ao vivo <ArrowUpRight size={16} />
        </a>
      )}
    </article>
  );
}

export function Proof() {
  if (!hasProof()) return null;
  return (
    <section id="provas" aria-labelledby="provas-title" className="scroll-mt-20 bg-secondary">
      <div className="container-site py-20">
        <p className="eyebrow">{pt.proof.menu}</p>
        <h2 id="provas-title" className="mt-4 text-3xl font-extrabold md:text-5xl">
          {pt.proof.title}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {pt.proof.items.map((p) => (
            <Card key={p.name} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
