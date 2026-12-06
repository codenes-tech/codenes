import { ExternalLink } from "lucide-react";
import { pt } from "@/content/pt";

/** Sem itens publicados a seção não existe (e o link do menu também some). */
export function hasProof(): boolean {
  return pt.proof.published && pt.proof.items.length > 0;
}

export function Proof() {
  if (!hasProof()) return null;
  return (
    <section id="provas" aria-labelledby="provas-title" className="scroll-mt-20 bg-secondary">
      <div className="container-site py-20">
        <p className="eyebrow">Veja um exemplo</p>
        <h2 id="provas-title" className="mt-4 text-3xl font-extrabold md:text-5xl">
          Projetos no ar
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pt.proof.items.map((p) => (
            <article key={p.name} className="overflow-hidden rounded-2xl bg-card">
              {p.image && (
                <img
                  src={p.image}
                  alt={`Print do site ${p.name}`}
                  width={1600}
                  height={1000}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              )}
              <div className="p-6">
                <p className="eyebrow">{p.segment}</p>
                <h3 className="mt-2 text-lg font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.result}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  Ver ao vivo <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
