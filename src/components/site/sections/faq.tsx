import { pt } from "@/content/pt";
import { FaqList } from "../faq-list";
import { SectionCta } from "./section-cta";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20">
      <div className="container-site grid gap-10 py-20 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">Dúvidas</p>
          <h2 id="faq-title" className="mt-4 text-3xl font-extrabold md:text-4xl">
            Perguntas frequentes
          </h2>
        </div>
        <div>
          <FaqList items={pt.faq} />
          <SectionCta location="faq" text="Ainda ficou com dúvida?" />
        </div>
      </div>
    </section>
  );
}
