import { ShieldCheck } from "lucide-react";
import { pt } from "@/content/pt";

export function Steps() {
  return (
    <section id="como-funciona" aria-labelledby="como-title" className="scroll-mt-20">
      <div className="container-site py-20">
        <p className="eyebrow">Como funciona</p>
        <h2 id="como-title" className="mt-4 text-3xl font-extrabold md:text-5xl">
          Do primeiro contato ao site no ar
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pt.steps.map((s, i) => (
            <div key={s.title} className="rounded-2xl border border-border bg-card p-8">
              <span className="font-display text-5xl font-extrabold text-primary">{i + 1}</span>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
          <ShieldCheck size={16} /> Ajustes por 7 dias incluídos
        </p>
      </div>
    </section>
  );
}
