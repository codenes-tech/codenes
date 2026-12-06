import { CheckCircle2, Instagram, Loader2, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { pt } from "@/content/pt";
import { INSTAGRAM_URL } from "@/domain/brand";
import { maskPhone } from "@/domain/phone";
import { SEGMENTS, WHATSAPP_QUICK_URL, leadSchema } from "@/domain/whatsapp";
import { submitLead } from "@/lib/leads.functions";
import { Link } from "@tanstack/react-router";
import { WhatsappLink } from "../whatsapp-link";

type Errors = Partial<
  Record<"name" | "phone" | "segment" | "message" | "consent" | "form", string>
>;

function Success() {
  return (
    <div role="status" className="rounded-2xl bg-ink-foreground/5 p-8 text-center md:p-12">
      <CheckCircle2 className="mx-auto text-primary" size={48} />
      <p className="mt-6 text-lg">
        Recebemos o seu pedido! Em breve nossa equipe entrará em contato. Se preferir, chame agora
        no WhatsApp.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <WhatsappLink href={WHATSAPP_QUICK_URL} location="contato-sucesso" className="btn-primary">
          <MessageCircle size={18} /> WhatsApp
        </WhatsappLink>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn-ghost">
          <Instagram size={18} /> Instagram
        </a>
      </div>
    </div>
  );
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [phone, setPhone] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = new FormData(e.currentTarget);
    const parsed = leadSchema.safeParse({
      ...Object.fromEntries(form),
      consent: form.get("consent") === "on",
      marketing: form.get("marketing") === "on",
    });
    const errs: Errors = {};
    if (!parsed.success)
      for (const issue of parsed.error.issues)
        errs[issue.path[0] as keyof Errors] ??= issue.message;
    if (!parsed.success) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSending(true);
    try {
      await submitLead({ data: parsed.data });
      setDone(true);
    } catch {
      setErrors({
        form: "Não conseguimos enviar agora (ou houve muitos envios seguidos). Seus dados continuam aqui, tente de novo em instantes ou chame no WhatsApp.",
      });
    } finally {
      setSending(false);
    }
  };

  const err = (k: keyof Errors) =>
    errors[k] && (
      <p role="alert" className="mt-1 text-sm text-destructive">
        {errors[k]}
      </p>
    );

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="scroll-mt-20 bg-ink text-ink-foreground"
    >
      <div className="container-site grid gap-10 py-20 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow">Orçamento</p>
          <h2 id="contato-title" className="mt-4 text-3xl font-extrabold md:text-5xl">
            {pt.finalCta.title}
          </h2>
          <p className="mt-4 text-ink-muted">{pt.finalCta.text}</p>
          <WhatsappLink href={WHATSAPP_QUICK_URL} location="contato" className="btn-primary mt-8">
            <MessageCircle size={18} /> Prefiro chamar no WhatsApp
          </WhatsappLink>
        </div>
        {done ? (
          <Success />
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="relative grid gap-5 rounded-2xl bg-ink-foreground/5 p-6 md:p-8"
          >
            <label className="block">
              <span className="mb-2 block font-semibold">Nome</span>
              <input
                name="name"
                className="field !text-foreground"
                autoComplete="name"
                maxLength={80}
              />
              {err("name")}
            </label>
            <label className="block">
              <span className="mb-2 block font-semibold">WhatsApp</span>
              <input
                name="phone"
                className="field !text-foreground"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="(00) 00000-0000"
                maxLength={15}
                value={phone}
                onChange={(e) => setPhone(maskPhone(e.target.value))}
              />
              {err("phone")}
            </label>
            <label className="block">
              <span className="mb-2 block font-semibold">O que você precisa?</span>
              <select name="segment" className="field !text-foreground" defaultValue="">
                <option value="" disabled>
                  Selecione
                </option>
                {SEGMENTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              {err("segment")}
            </label>
            <label className="block">
              <span className="mb-2 block font-semibold">
                Mensagem <span className="font-normal text-ink-muted">(opcional)</span>
              </span>
              <textarea
                name="message"
                className="field !text-foreground h-28 resize-none"
                maxLength={500}
                aria-describedby="message-hint"
                placeholder="Conte o que você vende e onde quer chegar"
              />
              <span id="message-hint" className="mt-1 block text-xs text-ink-muted">
                Não envie dados sensíveis (saúde, documentos, senhas, cartão) nem dados de
                terceiros.
              </span>
              {err("message")}
            </label>
            {/* Honeypot: invisível para pessoas e leitores de tela; robôs costumam preencher. */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Não preencha
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="flex items-start gap-3 text-sm">
              <input
                name="consent"
                type="checkbox"
                className="mt-1 h-4 w-4 accent-[var(--primary)]"
              />
              <span>
                Li e aceito a{" "}
                <Link to="/privacidade" target="_blank" className="font-semibold underline">
                  Política de Privacidade
                </Link>{" "}
                e autorizo a Codenes a usar meu nome e WhatsApp apenas para responder a este
                orçamento.
              </span>
            </label>
            {err("consent")}
            <label className="flex items-start gap-3 text-sm">
              <input
                name="marketing"
                type="checkbox"
                className="mt-1 h-4 w-4 accent-[var(--primary)]"
              />
              <span>
                Quero receber novidades e ofertas da Codenes{" "}
                <span className="text-ink-muted">(opcional; você pode sair quando quiser)</span>
              </span>
            </label>
            {errors.form && (
              <p
                role="alert"
                className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm"
              >
                {errors.form}
              </p>
            )}
            <button
              type="submit"
              className="btn-primary disabled:opacity-70"
              disabled={sending}
              aria-busy={sending}
            >
              {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              {sending ? "Enviando..." : "Solicitar orçamento"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
