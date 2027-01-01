import { useEffect, useRef, useState, type FormEvent } from "react";
import { INSTAGRAM_URL } from "@/domain/brand";
import { maskPhone } from "@/domain/phone";
import { WHATSAPP_QUICK_URL, leadSchema } from "@/domain/whatsapp";
import { submitLead } from "@/lib/leads.functions";
import { WhatsappLink } from "../site/whatsapp-link";
import { HOME_FAQ } from "./faq-data";
import { iniciarHome } from "./home-interativo.js";
import "./home.css";

type Campo = "name" | "phone" | "segment" | "consent" | "message" | "form";
type Erros = Partial<Record<Campo, string>>;

/** As três opções do protótipo viram os serviços que o sistema já conhece. */
const OPCOES = [
  {
    value: "vitrine",
    titulo: "Vitrine",
    texto: "Nossa loja pronta, com a sua marca",
    segmento: "Catálogo de produtos",
  },
  {
    value: "personalizado",
    titulo: "Personalizado",
    texto: "Um site feito para o seu negócio",
    segmento: "Site institucional",
  },
  {
    value: "nao-sei",
    titulo: "Ainda não sei",
    texto: "Ajudamos você a escolher",
    segmento: "Ainda não sei",
  },
] as const;

function Orcamento() {
  const [erros, setErros] = useState<Erros>({});
  const [enviando, setEnviando] = useState(false);
  const [feito, setFeito] = useState(false);
  const [phone, setPhone] = useState("");

  const limpa = (k: Campo) => setErros((e) => (e[k] ? { ...e, [k]: undefined } : e));

  const enviar = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (enviando) return;
    const f = new FormData(ev.currentTarget);
    const opcao = OPCOES.find((o) => o.value === f.get("s"));
    const lead = leadSchema.safeParse({
      name: f.get("name"),
      phone: f.get("phone"),
      segment: opcao?.segmento,
      message: f.get("message"),
      website: f.get("website"),
      consent: f.get("consent") === "on",
      marketing: f.get("marketing") === "on",
    });
    if (!lead.success) {
      const e: Erros = {};
      for (const i of lead.error.issues) e[i.path[0] as Campo] ??= i.message;
      setErros(e);
      const primeiro = (["name", "phone", "segment", "consent"] as const).find((k) => e[k]);
      const ids = { name: "n", phone: "w", segment: "s", consent: "c" } as const;
      const el = primeiro && document.getElementById(ids[primeiro]);
      (primeiro === "segment" ? el?.querySelector("input") : el)?.focus();
      return;
    }
    setErros({});
    setEnviando(true);
    try {
      await submitLead({ data: lead.data });
      setFeito(true);
    } catch {
      setErros({
        form: "Não conseguimos enviar agora (ou houve muitos envios seguidos). Seus dados continuam aqui, tente de novo em instantes ou chame no WhatsApp.",
      });
    } finally {
      setEnviando(false);
    }
  };

  if (feito)
    return (
      <div role="status" className="feito">
        <h3>Recebemos o seu pedido!</h3>
        <p>Em breve nossa equipe entrará em contato. Se preferir, chame agora no WhatsApp.</p>
        <div className="go">
          <WhatsappLink href={WHATSAPP_QUICK_URL} location="contato-sucesso" className="btn">
            WhatsApp
          </WhatsappLink>
          <a className="lnk" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>
    );

  return (
    <form noValidate onSubmit={enviar}>
      <div className="f">
        <label htmlFor="n">Nome</label>
        <input
          id="n"
          name="name"
          autoComplete="name"
          maxLength={80}
          required
          aria-describedby="n-e"
          aria-invalid={!!erros.name}
          onInput={() => limpa("name")}
        />
        <p className="e" id="n-e" hidden={!erros.name}>
          {erros.name}
        </p>
      </div>
      <div className="f">
        <label htmlFor="w">WhatsApp</label>
        <input
          id="w"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(00) 00000-0000"
          maxLength={15}
          required
          value={phone}
          aria-describedby="w-e"
          aria-invalid={!!erros.phone}
          onChange={(e) => {
            setPhone(maskPhone(e.target.value));
            limpa("phone");
          }}
        />
        <p className="e" id="w-e" hidden={!erros.phone}>
          {erros.phone}
        </p>
      </div>
      <div className="f full">
        <p className="lb" id="s-l">
          O que você precisa?
        </p>
        <div
          className="op"
          id="s"
          role="radiogroup"
          aria-labelledby="s-l"
          aria-required="true"
          aria-describedby="s-e"
          aria-invalid={!!erros.segment}
        >
          {OPCOES.map((o) => (
            <label key={o.value}>
              <input type="radio" name="s" value={o.value} onChange={() => limpa("segment")} />
              <b>{o.titulo}</b>
              <span>{o.texto}</span>
            </label>
          ))}
        </div>
        <p className="e" id="s-e" hidden={!erros.segment}>
          Escolha uma das três opções.
        </p>
      </div>
      <div className="f full">
        <label htmlFor="m">
          Conte um pouco da sua ideia <span>(opcional)</span>
        </label>
        <textarea
          id="m"
          name="message"
          rows={2}
          maxLength={500}
          placeholder="Ex.: tenho uma clínica e quero receber agendamentos"
          aria-describedby="m-d"
        />
        <p className="e dica" id="m-d" hidden={!!erros.message}>
          Não envie dados sensíveis (saúde, documentos, senhas, cartão) nem dados de terceiros.
        </p>
        <p className="e" hidden={!erros.message} role="alert">
          {erros.message}
        </p>
      </div>
      {/* Honeypot: invisível para pessoas e leitores de tela; robôs costumam preencher. */}
      <div aria-hidden className="mel">
        <label>
          Não preencha
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="f full ck">
        <input
          type="checkbox"
          id="c"
          name="consent"
          required
          aria-describedby="c-e"
          aria-invalid={!!erros.consent}
          onChange={() => limpa("consent")}
        />
        <label htmlFor="c">
          Li e aceito a{" "}
          <a href="/privacidade" target="_blank" rel="noopener">
            Política de Privacidade
          </a>{" "}
          e autorizo a Codenes a usar meu nome e WhatsApp apenas para responder a este orçamento.
        </label>
        <p className="e" id="c-e" hidden={!erros.consent}>
          Marque para podermos responder você.
        </p>
      </div>
      <div className="f full ck">
        <input type="checkbox" id="mk" name="marketing" />
        <label htmlFor="mk">
          Quero receber novidades e ofertas da Codenes (opcional; você pode sair quando quiser).
        </label>
      </div>
      {erros.form && (
        <p className="e full" role="alert">
          {erros.form}
        </p>
      )}
      <button className="btn full" type="submit" aria-busy={enviando} disabled={enviando}>
        {enviando ? "Enviando" : "Pedir orçamento"}
      </button>
    </form>
  );
}

export function Home() {
  const raiz = useRef<HTMLDivElement>(null);
  useEffect(() => (raiz.current ? iniciarHome(raiz.current) : undefined), []);
  return (
    <div className="hp" data-tone="ink" ref={raiz}>
      <header className="top">
        <a className="logo" href="#inicio" aria-label="Codenes, voltar ao início">
          <span>
            Codenes<i>.</i>
          </span>
        </a>
        <nav id="menu" aria-label="Principal">
          <a href="#landing" data-nav="ex">
            Exemplos
          </a>
          <a href="#como" data-nav="como">
            Como funciona
          </a>
          <a href="#projetos" data-nav="proj">
            Projetos
          </a>
          <a className="btn sm" href="#orcamento">
            Orçamento
          </a>
        </nav>
        <button className="burger" aria-expanded="false" aria-controls="menu">
          Menu
        </button>
      </header>

      <nav className="rail" aria-label="Telas da página" />

      <section className="t hero" id="inicio" data-tone="ink" data-name="Início">
        <div className="txt">
          <h1>Seu negócio pronto para vender pela internet.</h1>
          <p className="lead">
            Criamos lojas, catálogos, cardápios, agendas e landing pages que levam o pedido até o
            seu WhatsApp. Para pequenas e médias empresas de todo o Brasil.
          </p>
          <div className="go">
            <a className="btn" href="#orcamento">
              Pedir orçamento
            </a>
            <a className="lnk" href="#landing">
              Ver exemplos
            </a>
          </div>
          <div className="ctl" role="group" aria-label="Exemplos em destaque">
            <button data-h="-1" aria-label="Exemplo anterior">
              <svg viewBox="0 0 24 24">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button data-h="p" aria-label="Pausar a troca automática">
              <svg viewBox="0 0 24 24">
                <path d="M9 6v12M15 6v12" />
              </svg>
            </button>
            <button data-h="1" aria-label="Próximo exemplo">
              <svg viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <p id="hcap" />
          </div>
        </div>
        <div className="strip" aria-hidden="true" inert />
      </section>

      <section
        className="t side"
        id="landing"
        data-tone="cream"
        data-name="Landing page"
        data-g="ex"
      >
        <div className="txt">
          <h2>Landing page</h2>
          <p className="lead">Uma página, um objetivo: fazer o cliente chamar você.</p>
          <p>Para divulgar um serviço, uma promoção ou anunciar no Google e no Instagram.</p>
          <div className="pts" role="group" aria-labelledby="pts-l">
            <p id="pts-l">Veja cada parte da página</p>
          </div>
          <a className="btn" href="#orcamento" data-pick="Landing page">
            Quero uma assim
          </a>
          <p className="fic">Prumo Pilates é um exemplo fictício.</p>
        </div>
        <div className="stage bleed">
          <div className="br" id="m-pru" />
          <div className="ph so-cel" data-p="pru" />
        </div>
      </section>

      <section className="t stack" id="catalogo" data-tone="sand" data-name="Catálogo" data-g="ex">
        <div className="txt">
          <h2>Catálogo</h2>
          <div>
            <p className="lead">
              Seus produtos com foto e preço, e o pedido chega pronto no WhatsApp.
            </p>
            <p className="fic">
              Papel de Seda é um exemplo fictício. Filtre e adicione para testar.
            </p>
          </div>
          <a className="btn" href="#orcamento" data-pick="Catálogo de produtos">
            Quero um assim
          </a>
        </div>
        <div className="stage">
          <div className="br" id="m-papel" />
        </div>
      </section>

      <section
        className="t side vit"
        id="vitrine"
        data-tone="orange"
        data-name="Vitrine"
        data-g="ex"
      >
        <div className="txt">
          <h2>Vitrine</h2>
          <p className="lead">A nossa loja pronta para moda, calçados e acessórios.</p>
          <p>
            Você cadastra os produtos, escolhe o visual e recebe o pedido pelo painel e pelo
            WhatsApp.
          </p>
          <fieldset className="sw">
            <legend>Troque a cor da loja</legend>
          </fieldset>
          <a className="btn dark" href="#orcamento" data-pick="Vitrine">
            Quero a minha
          </a>
          <p className="fic">Solária é um exemplo fictício.</p>
        </div>
        <div className="stage trio">
          <div className="ph" data-p="solEd" />
          <div className="ph" data-p="sol" />
          <div className="ph" data-p="solLook" />
        </div>
      </section>

      <section
        className="t side ag"
        id="agendamento"
        data-tone="cream"
        data-name="Agendamento"
        data-g="ex"
      >
        <div className="txt">
          <h2>Agenda online</h2>
          <p className="lead">O cliente escolhe o serviço, o dia e a hora. Você só atende.</p>
          <p>Para barbearias, salões, clínicas, estúdios e quem trabalha com hora marcada.</p>
          <a className="btn" href="#orcamento" data-pick="Site com agendamento">
            Quero um assim
          </a>
          <p className="fic">
            Navalha &amp; Prosa é um exemplo fictício. Marque um horário para testar.
          </p>
        </div>
        <div className="stage duo">
          <div className="ph" data-p="nav" id="m-nav" />
          <div className="agenda">
            <h3>Agenda da barbearia</h3>
            <p className="dia">Sexta, 15</p>
            <ol id="dia" aria-live="polite" />
          </div>
        </div>
      </section>

      <section
        className="t side card"
        id="cardapio"
        data-tone="ink"
        data-name="Cardápio digital"
        data-g="ex"
      >
        <div className="txt">
          <h2>Cardápio digital</h2>
          <p className="lead">Seu cliente escolhe, o pedido chega pronto no WhatsApp.</p>
          <p>Para restaurantes, lanchonetes e delivery. Sem taxa por pedido.</p>
          <a className="btn" href="#orcamento" data-pick="Cardápio digital">
            Quero um assim
          </a>
          <p className="fic">Dona Zefa é um exemplo fictício. Monte um pedido para testar.</p>
        </div>
        <div className="stage duo">
          <div className="ph" data-p="zefa" id="m-zefa" />
          <div className="msg">
            <h3>O que chega para o restaurante</h3>
            <div id="msg" aria-live="polite" />
          </div>
        </div>
      </section>

      <section
        className="t como"
        id="como"
        data-tone="cream"
        data-name="Como funciona"
        data-g="como"
      >
        <div>
          <h2>Da conversa ao site no ar</h2>
          <ol className="steps">
            <li>
              <h3>Conversa rápida</h3>
              <p>Você conta como o seu negócio funciona e o que quer vender.</p>
            </li>
            <li>
              <h3>Criação</h3>
              <p>Escrevemos os textos e montamos o visual do site. Pronto em até 7 dias.</p>
            </li>
            <li>
              <h3>No ar</h3>
              <p>
                Publicamos o site, rápido no celular e com o WhatsApp a um toque. Ajustes por 7 dias
                incluídos.
              </p>
            </li>
          </ol>
        </div>
        <div className="faq">
          <h3>Perguntas frequentes</h3>
          {HOME_FAQ.map((f, i) => (
            <details name="f" key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="t proj" id="projetos" data-tone="sand" data-name="Projetos" data-g="proj">
        <div className="cab">
          <h2>Nosso trabalho</h2>
          <p>Lojas, sistemas e sites feitos do zero, cada um com o seu visual. Clique para ver.</p>
        </div>
        <div className="real">
          <div className="br" id="p-tela" aria-live="polite">
            <div className="url">
              <span />
              <a target="_blank" rel="noopener">
                Abrir site
              </a>
            </div>
            <img alt="" width="1100" height="600" />
          </div>
          <ul className="pl" aria-label="Escolha um projeto" />
        </div>
      </section>

      <section className="t orc" id="orcamento" data-tone="ink" data-name="Orçamento" data-g="orc">
        <div className="meio">
          <div>
            <h2>Vamos conversar sobre o seu projeto?</h2>
            <p className="lead">Conte a sua ideia e receba a proposta pelo WhatsApp.</p>
          </div>
          <Orcamento />
        </div>
        <footer>
          <span>
            © {new Date().getFullYear()} Codenes. Limoeiro do Norte, Ceará. Atendemos todo o Brasil.
          </span>
          <a href="/privacidade">Política de Privacidade</a>
        </footer>
      </section>
    </div>
  );
}
