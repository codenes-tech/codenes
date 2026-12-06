import { MessageCircle, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import botAvatar from "@/assets/assistente-bot.png";
import { assistente } from "@/content/assistente";
import {
  ASSISTANT_BUSINESS_MAX,
  ASSISTANT_NAME_MAX,
  buildAssistantUrl,
  cleanAssistantText,
  isValidAssistantName,
} from "@/domain/whatsapp";
import { trackWhatsappClick } from "@/lib/analytics";

type Step = "service" | "name" | "business" | "done";
type Service = (typeof assistente.services)[number];

const TYPING_MS = 600;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** "Digitando…" por 600 ms antes de cada mensagem da Codenes; sem espera com movimento reduzido. */
function useTyping(key: string): boolean {
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    setTyping(true);
    const id = window.setTimeout(() => setTyping(false), TYPING_MS);
    return () => window.clearTimeout(id);
  }, [key]);
  return typing;
}

function Bot({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-secondary px-3.5 py-2.5 text-[15px] leading-snug text-secondary-foreground">
      {children}
    </p>
  );
}

function Me({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[85%] self-end break-words rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-[15px] leading-snug text-primary-foreground">
      {children}
    </p>
  );
}

function Dots() {
  return (
    <p
      className="self-start rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-secondary-foreground"
      aria-label="Digitando"
    >
      <span aria-hidden="true" className="tracking-widest">
        ···
      </span>
    </p>
  );
}

const field =
  "min-h-11 w-full rounded-xl border border-input bg-background px-3 text-[15px] text-foreground";
const smallBtn =
  "min-h-11 rounded-xl px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-primary";

export function AssistantPanel({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const errId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>("service");
  const [service, setService] = useState<Service | null>(null);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(false);
  const typing = useTyping(step);

  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!typing && (step === "name" || step === "business")) inputRef.current?.focus();
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [step, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const restart = () => {
    setStep("service");
    setService(null);
    setName("");
    setBusiness("");
    setDraft("");
    setError(false);
  };

  const submitName = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidAssistantName(draft)) return setError(true);
    setName(cleanAssistantText(draft, ASSISTANT_NAME_MAX));
    setDraft("");
    setError(false);
    setStep("business");
  };

  const submitBusiness = (value: string) => {
    setBusiness(cleanAssistantText(value, ASSISTANT_BUSINESS_MAX));
    setDraft("");
    setStep("done");
  };

  const url = service ? buildAssistantUrl({ name, business, service: service.phrase }) : "";

  return (
    <div
      ref={panelRef}
      id="assistente"
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabIndex={-1}
      className="assistant-panel fixed bottom-24 right-4 z-50 flex max-h-[min(70svh,480px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-xl outline-none sm:w-[360px] sm:max-h-[min(520px,calc(100svh-7rem))] dark:bg-ink dark:text-ink-foreground"
    >
      <div className="flex h-16 shrink-0 items-center gap-3 bg-ink px-4 text-ink-foreground">
        <span className="relative shrink-0">
          <img
            src={botAvatar}
            alt="Assistente virtual da Codenes"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover object-top"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-primary"
          />
        </span>
        <p id={titleId} className="min-w-0 flex-1 leading-tight">
          <span className="sr-only">{assistente.title}. </span>
          <span className="block font-display text-base">{assistente.headerName}</span>
          <span className="block text-xs text-ink-muted">{assistente.headerStatus}</span>
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label={assistente.close}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-4"
      >
        <Bot>{assistente.greeting}</Bot>
        <Bot>{assistente.askService}</Bot>
        {service && <Me>{service.label}</Me>}
        {service && (step === "name" && typing ? <Dots /> : <Bot>{assistente.askName}</Bot>)}
        {name && <Me>{name}</Me>}
        {name && (step === "business" && typing ? <Dots /> : <Bot>{assistente.askBusiness}</Bot>)}
        {step === "done" && (business ? <Me>{business}</Me> : null)}
        {step === "done" && (typing ? <Dots /> : <Bot>{assistente.done(name)}</Bot>)}
      </div>

      <div className="shrink-0 border-t border-border p-3">
        {step === "service" && (
          <div className="flex flex-wrap gap-2">
            {assistente.services.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setService(s);
                  setStep("name");
                }}
                className={`${smallBtn} border border-primary text-foreground hover:bg-primary hover:text-primary-foreground dark:text-ink-foreground`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        {step === "name" && !typing && (
          <form onSubmit={submitName} noValidate className="flex flex-col gap-2">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={ASSISTANT_NAME_MAX}
                autoComplete="given-name"
                aria-label={assistente.askName}
                aria-invalid={error}
                aria-describedby={error ? errId : undefined}
                className={field}
              />
              <button type="submit" className={`${smallBtn} bg-primary text-primary-foreground`}>
                {assistente.send}
              </button>
            </div>
            {error && (
              <p id={errId} role="alert" className="text-xs text-destructive">
                {assistente.nameError}
              </p>
            )}
          </form>
        )}

        {step === "business" && !typing && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitBusiness(draft);
            }}
            className="flex gap-2"
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={ASSISTANT_BUSINESS_MAX}
              autoComplete="organization"
              aria-label={assistente.askBusiness}
              className={field}
            />
            <button type="submit" className={`${smallBtn} bg-primary text-primary-foreground`}>
              {assistente.send}
            </button>
            <button
              type="button"
              onClick={() => submitBusiness("")}
              className={`${smallBtn} border border-border text-foreground dark:text-ink-foreground`}
            >
              {assistente.skip}
            </button>
          </form>
        )}

        {step === "done" && !typing && (
          <div className="flex flex-col gap-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsappClick("assistente")}
              className="btn-primary w-full justify-center"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {assistente.finalButton}
            </a>
            <p className="text-xs text-muted-foreground dark:text-ink-muted">
              {assistente.privacyNote}
            </p>
          </div>
        )}

        {step !== "service" && (
          <button
            type="button"
            onClick={restart}
            className="mt-2 min-h-11 px-1 text-xs text-muted-foreground underline underline-offset-2 dark:text-ink-muted"
          >
            {assistente.restart}
          </button>
        )}
      </div>
    </div>
  );
}
