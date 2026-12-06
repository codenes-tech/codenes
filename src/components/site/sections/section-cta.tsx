import { ArrowRight } from "lucide-react";
import { buildServiceUrl } from "@/domain/whatsapp";
import { WhatsappLink } from "../whatsapp-link";

/** CTA de WhatsApp ao fim de uma seção; herda a cor do fundo da seção. */
export function SectionCta({ location, text }: { location: string; text: string }) {
  return (
    <div className="mt-12 flex flex-wrap items-center gap-4">
      <p className="opacity-75">{text}</p>
      <WhatsappLink
        href={buildServiceUrl()}
        location={location}
        className="btn-primary !px-5 !py-3 text-sm"
      >
        Falar no WhatsApp <ArrowRight size={16} />
      </WhatsappLink>
    </div>
  );
}
