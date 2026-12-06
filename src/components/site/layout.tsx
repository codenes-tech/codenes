import { ArrowUp, Menu, MessageCircle, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { AssistantPanel } from "./assistant";
import { setAssistantOpen, useAssistantOpen } from "./assistant-state";
import { assistente } from "@/content/assistente";
import { useBalloon } from "./whatsapp-balloon";
import { hasProof } from "@/content/proof";
import { pt } from "@/content/pt";
import { ThemeToggle } from "./theme";
import { useActiveSection } from "./use-active-section";

const NAV = [
  { id: "servicos", label: "Serviços" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "provas", label: pt.proof.menu },
  { id: "precos", label: "Preços" },
  { id: "sobre", label: "Sobre" },
  { id: "faq", label: "FAQ" },
];

/** Na home, rola suave ao topo em vez de navegar; fora dela o href leva a /#inicio. */
function goTop(e: MouseEvent<HTMLAnchorElement>) {
  if (window.location.pathname !== "/") return;
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", "/");
}

export function Header() {
  const [open, setOpen] = useState(false);
  const items = NAV.filter((n) => n.id !== "provas" || hasProof());
  const active = useActiveSection(items.map((n) => n.id));
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <a
          href="/#inicio"
          onClick={goTop}
          aria-label="Codenes, voltar ao início"
          className="font-display text-2xl font-extrabold tracking-tight text-foreground"
        >
          Codenes<span className="text-primary">.</span>
        </a>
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
          <a href="/#contato" className="btn-primary hidden !py-2.5 text-sm sm:inline-flex">
            Orçamento
          </a>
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
          <a href="/#contato" onClick={() => setOpen(false)} className="btn-primary mt-2">
            Pedir orçamento
          </a>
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
          <p className="text-ink-muted">
            © {new Date().getFullYear()} Codenes. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

function useScrolledPast(fraction: number): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * fraction);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return past;
}

const BALLOON_TEXT = "Oi! Quer um site que venda? Fale comigo no WhatsApp";

/** Botão flutuante: abre o assistente de mensagem (roteiro fixo). O balão de convite também abre. */
export function WhatsappFloat() {
  const visible = useScrolledPast(0.6);
  const open = useAssistantOpen();
  const balloon = useBalloon(visible && !open);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setAssistantOpen(false);
    buttonRef.current?.focus();
  }, []);
  const openAssistant = () => {
    if (!balloon.closed) balloon.close();
    setAssistantOpen(true);
  };

  if (!visible && !open) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && <AssistantPanel onClose={close} />}
      {balloon.show && (
        <div
          role="group"
          aria-label="Convite para falar no WhatsApp"
          className="wa-balloon absolute bottom-1 right-[4.25rem] flex w-[min(16rem,calc(100vw-6.5rem))] items-start gap-1 rounded-2xl bg-primary py-3 pl-4 pr-1 text-sm font-semibold leading-snug text-primary-foreground shadow-xl"
        >
          <button
            type="button"
            onClick={openAssistant}
            className="min-h-11 flex-1 py-1 text-left underline-offset-2 hover:underline"
          >
            {BALLOON_TEXT}
          </button>
          <button
            type="button"
            onClick={balloon.close}
            aria-label="Fechar convite"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-black/10"
          >
            <X size={16} />
          </button>
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close() : openAssistant())}
        aria-label={open ? assistente.close : assistente.open}
        aria-expanded={open}
        aria-controls="assistente"
        aria-haspopup="dialog"
        className={`${open ? "" : "wa-pulse "}relative grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105`}
      >
        {open ? <X size={26} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}

/** Seta para voltar ao topo, acima do botão do WhatsApp. */
export function BackToTop() {
  const visible = useScrolledPast(1.2);
  const assistantOpen = useAssistantOpen();
  if (!visible || assistantOpen) return null;
  return (
    <button
      type="button"
      aria-label="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-24 right-5 z-50 grid h-12 w-12 place-items-center rounded-full border border-border bg-background text-foreground shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <ArrowUp size={22} />
    </button>
  );
}
