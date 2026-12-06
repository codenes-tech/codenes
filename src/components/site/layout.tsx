import { Link } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { WHATSAPP_QUICK_URL } from "@/domain/whatsapp";
import { hasProof } from "./sections/proof";
import { ThemeToggle } from "./theme";
import { useActiveSection } from "./use-active-section";
import { WhatsappLink } from "./whatsapp-link";

const NAV = [
  { id: "servicos", label: "Serviços" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "provas", label: "Provas" },
  { id: "precos", label: "Preços" },
  { id: "sobre", label: "Sobre" },
  { id: "faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const items = NAV.filter((n) => n.id !== "provas" || hasProof());
  const active = useActiveSection(items.map((n) => n.id));
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="font-display text-2xl font-extrabold tracking-tight text-foreground"
        >
          Codenes<span className="text-primary">.</span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
          {items.map((n) => (
            <a
              key={n.id}
              href={`/#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className={`relative py-1 text-sm font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:rounded-full after:bg-primary after:transition-all hover:text-foreground ${
                active === n.id ? "text-foreground after:w-full" : "text-muted-foreground after:w-0"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <WhatsappLink
            href={WHATSAPP_QUICK_URL}
            location="header"
            className="btn-primary hidden !py-2.5 text-sm sm:inline-flex"
          >
            Orçamento
          </WhatsappLink>
          <button
            className="grid h-11 w-11 place-items-center lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menu mobile" className="container-site flex flex-col gap-1 pb-4 lg:hidden">
          {items.map((n) => (
            <a
              key={n.id}
              href={`/#${n.id}`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 font-medium hover:bg-muted"
            >
              {n.label}
            </a>
          ))}
          <WhatsappLink href={WHATSAPP_QUICK_URL} location="menu" className="btn-primary mt-2">
            Orçamento no WhatsApp
          </WhatsappLink>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-site flex flex-col gap-6 border-t border-ink-foreground/10 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-4xl font-extrabold">
            Codenes<span className="text-primary">.</span>
          </p>
          <p className="mt-2 max-w-sm text-sm text-ink-muted">
            Sites, landing pages e cardápios digitais que vendem.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm md:items-end">
          <WhatsappLink
            href={WHATSAPP_QUICK_URL}
            location="footer"
            className="inline-flex items-center gap-2 font-semibold hover:text-primary"
          >
            <MessageCircle size={16} /> WhatsApp (88) 99937-5708
          </WhatsappLink>
          <p className="text-ink-muted">
            © {new Date().getFullYear()} Codenes. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Botão flutuante só no mobile, depois do hero para não cobrir o CTA principal. */
export function WhatsappFloat() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <WhatsappLink
      href={WHATSAPP_QUICK_URL}
      location="flutuante"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#128C7E] text-white shadow-lg transition-transform hover:scale-105 md:hidden"
    >
      <MessageCircle size={26} />
    </WhatsappLink>
  );
}
