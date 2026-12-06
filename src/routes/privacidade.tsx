import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import policy from "../../docs/legal/politica-de-privacidade.md?raw";
import { Markdown } from "@/lib/markdown";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacidade")({
  head: () => {
    const base = pageMeta(
      "Política de Privacidade | Codenes",
      "Como a Codenes trata os dados enviados no formulário de orçamento.",
      "/privacidade",
    );
    // Rascunho em revisão jurídica: não indexar até a versão final.
    return { ...base, meta: [...base.meta, { name: "robots", content: "noindex" }] };
  },
  component: Privacy,
});

function Privacy() {
  return (
    <section aria-labelledby="privacidade-title" className="container-site max-w-3xl py-16">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft size={16} /> Voltar ao site
      </Link>
      <h1 id="privacidade-title" className="sr-only">
        Política de Privacidade
      </h1>
      <div className="mt-8">
        <Markdown source={policy} />
      </div>
    </section>
  );
}
