import { ArrowRight } from "lucide-react";

/** CTA ao fim de uma seção: leva ao formulário de orçamento. Herda a cor do fundo da seção. */
export function SectionCta({ text }: { location?: string; text: string }) {
  return (
    <div className="mt-12 flex flex-wrap items-center gap-4">
      <p className="opacity-75">{text}</p>
      <a href="#contato" className="btn-primary !px-5 !py-3 text-sm">
        Pedir orçamento <ArrowRight size={16} />
      </a>
    </div>
  );
}
