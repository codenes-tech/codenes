import { pt } from "@/content/pt";
import { buildServiceUrl, formatBRL } from "@/domain/whatsapp";
import { WhatsappLink } from "../whatsapp-link";
import { SectionCta } from "./section-cta";

/** Única seção do site que mostra valores. Os números vêm de `pt.services`. */
export function Pricing() {
  const p = pt.pricing;
  const monthlyFrom = Math.min(...pt.services.flatMap((s) => (s.monthly ? [s.monthly] : [])));
  return (
    <section id="precos" aria-labelledby="precos-title" className="scroll-mt-20">
      <div className="container-site py-20">
        <p className="eyebrow">Preços</p>
        <h2 id="precos-title" className="mt-4 text-3xl font-extrabold md:text-5xl">
          {p.title}
        </h2>
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {pt.services.map((s) => (
            <li
              key={s.id}
              className="grid gap-3 py-5 md:grid-cols-[1.4fr_1.4fr_auto] md:items-center"
            >
              <h3 className="text-lg font-bold">{s.name}</h3>
              <p>
                {s.priceFrom ? (
                  <>
                    <span className="text-sm text-muted-foreground">
                      {s.priceLabel ?? "a partir de"}{" "}
                    </span>
                    <span className="font-display text-xl font-extrabold text-primary">
                      {formatBRL(s.priceFrom)}
                    </span>
                    {s.priceNote && (
                      <span className="text-sm text-muted-foreground"> · {s.priceNote}</span>
                    )}
                  </>
                ) : (
                  <span className="font-semibold">Consulte</span>
                )}
              </p>
              <WhatsappLink
                href={buildServiceUrl(s.name)}
                location={`preco-${s.id}`}
                className="btn-ghost !px-5 !py-2.5 text-sm"
              >
                Quero esse
              </WhatsappLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted-foreground">
          {p.monthlyText}
          {Number.isFinite(monthlyFrom) && (
            <>
              {" "}
              a partir de <strong className="text-primary">{formatBRL(monthlyFrom)}/mês</strong>.
            </>
          )}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{p.fidelity}</p>
        <p className="mt-2 text-sm text-muted-foreground">{p.note}</p>
        <SectionCta location="precos" text="Quer saber o valor para o seu caso?" />
      </div>
    </section>
  );
}
