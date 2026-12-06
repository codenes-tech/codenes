import { Instagram, Linkedin } from "lucide-react";
import { pt } from "@/content/pt";
import { INSTAGRAM_URL, LINKEDIN_URL } from "@/domain/brand";
import fotoNunes from "@/assets/foto_nunes.webp";

export function About() {
  const a = pt.about;
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="scroll-mt-20 bg-ink text-ink-foreground"
    >
      <div className="container-site grid gap-12 py-20 md:grid-cols-[1fr_1.4fr]">
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={fotoNunes}
            alt="Wesley Nunes, fundador da Codenes"
            width={800}
            height={1000}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-8 pt-16 text-ink-foreground">
            <p className="font-display text-3xl font-extrabold">Wesley Nunes</p>
            <p className="mt-1 text-ink-foreground/85">Fundador e desenvolvedor · {a.city}</p>
          </div>
        </div>
        <div className="space-y-6 text-lg text-ink-muted">
          <p className="eyebrow">Sobre</p>
          <h2
            id="sobre-title"
            className="!mt-2 text-3xl font-extrabold text-ink-foreground md:text-5xl"
          >
            {a.title}
          </h2>
          {a.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="flex flex-wrap gap-3 pt-2 text-ink-foreground">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost !py-2.5 text-sm"
              aria-label="LinkedIn do Wesley"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost !py-2.5 text-sm"
              aria-label="Instagram do Wesley"
            >
              <Instagram size={18} /> Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
