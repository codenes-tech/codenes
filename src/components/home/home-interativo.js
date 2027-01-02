/* Partes interativas da página inicial (exemplos, passeio pela landing page, uma tela por giro).
   Porte fiel do protótipo aprovado (docs/prototipo-home/fonte/app.js). O formulário é do React. */
export function iniciarHome(root) {
  const I = {
    pf: "/home/img/pf.webp",
    suco: "/home/img/suco.webp",
    feijoada: "/home/img/feijoada.webp",
    farofa: "/home/img/farofa.webp",
    caip: "/home/img/caipirinha.webp",
    pic: "/home/img/picanha.webp",
    alonga: "/home/img/l_alonga.webp",
    sala: "/home/img/l_sala.webp",
    aula: "/home/img/l_aula.webp",
    teal: "/home/img/s_teal.webp",
    caneta: "/home/img/s_caneta.webp",
    washi: "/home/img/s_washi.webp",
    trio: "/home/img/s_trio.webp",
    clip: "/home/img/s_clip.webp",
    verm: "/home/img/s_verm.webp",
    kraft: "/home/img/s_kraft.webp",
    lapis: "/home/img/s_lapis.webp",
    roxo: "/home/img/m_oculosr.webp",
    verme: "/home/img/m_oculosv.webp",
    azul: "/home/img/m_oculosn.webp",
    bolsa: "/home/img/m_bolsaa.webp",
    barba: "/home/img/c_barba.webp",
    tff: "/home/img/t_filaflow-v2.webp",
    thv: "/home/img/t_hellovitrine.webp",
    tpf: "/home/img/t_portfolio-v2.webp",
    ff: "/home/img/filaflow.svg",
    hv: "/home/img/hellovitrine.svg",
    port: "/home/img/portfolio-v2.svg",
    tihb: "/home/img/t_inhousebank.webp",
    tins: "/home/img/t_inseminaai.webp",
    ihb: "/home/img/inhousebank.svg",
    ins: "/home/img/inseminaai.svg",
  };
  const $ = (s, r = root) => r.querySelector(s),
    $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const fim = [];
  let vivo = true;
  const on = (t, e, f, o) => {
    t.addEventListener(e, f, o);
    fim.push(() => t.removeEventListener(e, f, o));
  };
  /* React em desenvolvimento liga a tela duas vezes: limpa o que esta função acrescenta */
  $(".pts > div")?.remove();
  $$(".sw button").forEach((b) => b.remove());
  const rs = (n) => "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  const im = (k, a = "") => `<div class="im"><img src="${I[k]}" alt="${a}"></div>`;

  /* ---------- projetos: [nome, tipo, logo, tela, endereço (vazio = ainda fora do ar)] ---------- */
  const PROJ = [
    ["Hello Vitrine", "Loja online completa", "hv", "thv", ""],
    ["In-House Bank", "Sistema financeiro", "ihb", "tihb", "inhousebank.codenes.com.br"],
    ["FilaFlow", "Organização de tarefas", "ff", "tff", ""],
    ["Insemina aí", "Aplicativo para o campo", "ins", "tins", "inseminaai.codenes.com.br"],
    ["Wesley Nunes", "Landing page de apresentação", "port", "tpf", "portfolio.codenes.com.br"],
  ];
  $(".pl").innerHTML = PROJ.map(
    (p, i) =>
      `<li><button data-i="${i}"><img src="${I[p[2]]}" alt="" loading="lazy"><span><b>${p[0]}</b>${p[1]}</span></button></li>`,
  ).join("");
  const verP = (i) => {
    const p = PROJ[i],
      t = $("#p-tela"),
      a = $("a", t),
      m = $("img", t);
    m.src = I[p[3]];
    m.alt = "Página inicial do projeto " + p[0];
    $(".url span", t).textContent = p[4] || p[0];
    a.hidden = !p[4];
    if (p[4]) {
      a.href = "https://" + p[4];
      a.setAttribute("aria-label", "Abrir " + p[0] + " em nova aba");
    } else {
      a.removeAttribute("href");
      a.removeAttribute("aria-label");
    }
    $$(".pl button").forEach((b, k) => b.setAttribute("aria-pressed", k == i));
  };
  $(".pl").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) verP(+b.dataset.i);
  };
  verP(0);

  /* ---------- exemplos ---------- */
  const PAP = [
    ["Caderno trio", "trio", 34.9, "Cadernos"],
    ["Lápis de cor 48", "teal", 89.9, "Escrita"],
    ["Fita washi gatinho", "washi", 12.5, "Fitas"],
    ["Caneta ponta fina", "caneta", 42, "Escrita"],
    ["Caderneta vermelha", "verm", 27.9, "Cadernos"],
    ["Lápis pastel 36", "lapis", 74.9, "Escrita"],
    ["Clipes coloridos", "clip", 9.9, "Mesa"],
    ["Bloco kraft", "kraft", 18.9, "Cadernos"],
  ];
  const ZEF = [
    ["Bife com salada", "pf", 29.9],
    ["Feijoada da casa", "feijoada", 38],
    ["Farofa de ovo", "farofa", 12],
    ["Picanha na chapa", "pic", 54.9],
    ["Suco de laranja", "suco", 9.5],
  ];
  const cart = { 0: 1, 4: 2 };
  const sp = (n, k, v) => `<div class="pr">${im(k, n)}<p>${n}<b>${rs(v)}</b></p></div>`;
  const BEN = [
    ["Turma de até 4 alunos", "A professora corrige o seu movimento na hora."],
    ["Primeira aula grátis", "Você conhece o estúdio antes de decidir."],
    ["Das 6h às 21h", "Antes do trabalho, no almoço ou à noite."],
  ];
  const DEP = [
    ["“Em turma pequena a professora olha para você o tempo todo.”", "Lúcia, 52 anos"],
    ["“Marquei pelo site no domingo. Na terça já estava na aula.”", "Renato, 38 anos"],
    ["“Treino às 6h e chego ao trabalho com outra disposição.”", "Paula, 41 anos"],
  ];
  const PLA = [
    ["1 vez por semana", "R$ 190"],
    ["2 vezes por semana", "R$ 320"],
    ["3 vezes por semana", "R$ 420"],
  ];
  const P = {
    pru: () =>
      `<div class="s pru"><div class="pg"><section><div class="im"><img src="${I.alonga}" alt="Aluna se alongando no aparelho de pilates"><b class="lg">Prumo</b></div><div class="a"><b class="h">Uma hora por semana para as suas costas.</b><p>Pilates com até 4 alunos por turma.</p><span class="cta">Quero minha aula grátis</span></div></section><section class="w"><b class="h2">Por que aqui</b>${BEN.map((b) => `<p><b>${b[0]}</b>${b[1]}</p>`).join("")}</section><section class="q"><b class="h2">Quem já treina</b>${DEP.slice(
        0,
        2,
      )
        .map((d) => `<p>${d[0]}<b>${d[1]}</b></p>`)
        .join(
          "",
        )}</section><section class="w pl"><b class="h2">Planos</b>${PLA.map((p, i) => `<div class="${i == 1 ? "on" : ""}"><span>${p[0]}</span><b>${p[1]}</b></div>`).join("")}</section><section class="fim"><b class="h">Sua primeira aula é grátis.</b><span class="cta">Quero minha aula grátis</span></section></div></div>`,
    pap: () =>
      `<div class="s pap"><div class="nv"><span class="lg">Papel de Seda</span></div><div class="ch"><span class="on">Tudo</span><span>Cadernos</span><span>Escrita</span></div><div class="gr">${[
        2, 1, 0, 6, 4, 3,
      ]
        .map((i) => PAP[i])
        .map(
          (p) =>
            `<div class="pr">${im(p[1])}<div class="i"><span><span class="n">${p[0]}</span><br><span class="v">${rs(p[2])}</span></span></div></div>`,
        )
        .join("")}</div></div>`,
    sol: () =>
      `<div class="s sol"><div class="hd"><span class="lg">Solária</span></div><div class="gr">${sp("Óculos Praia", "roxo", 149) + sp("Gatinho rubi", "verme", 169) + sp("Bolsa girassol", "bolsa", 219) + sp("Quadrado nude", "azul", 159)}</div></div>`,
    solEd: () =>
      `<div class="s sol"><div class="hd"><span class="lg">Solária</span></div><div style="flex:1;min-height:0">${`<img src="${I.verme}" alt="Óculos gatinho vermelho">`}</div><div class="ed" style="padding-top:1em"><span class="tt">Gatinho rubi</span><span>${rs(169)}</span><span class="bt">Pôr na sacola</span></div></div>`,
    solLook: () =>
      `<div class="s sol"><div style="flex:1;min-height:0"><img src="${I.bolsa}" alt="Bolsa amarela"></div><div class="hd" style="display:grid;gap:.5em"><span class="lg" style="font-size:2.3em">Verão de bolsa amarela</span><span>Ver a coleção</span></div></div>`,
    nav: () =>
      `<div class="s nav"><div class="ft"><img src="${I.barba}" alt="Homem de barba feita"><b>Navalha<br>&amp; Prosa</b></div><div class="bd"><p>Escolha o serviço</p><div class="opc">${[
        ["Corte", "R$ 40"],
        ["Corte e barba", "R$ 65"],
      ]
        .map(
          (o, i) =>
            `<button type="button" data-sv="${o[0]}" aria-pressed="${!!i}"><span>${o[0]}</span><b>${o[1]}</b></button>`,
        )
        .join("")}</div><p>Sexta, 15</p><div class="hr">${[
        "14:00",
        "14:30",
        "15:00",
        "15:30",
        "16:00",
        "16:30",
      ]
        .map(
          (h) =>
            `<button type="button" data-hr="${h}" aria-pressed="${h == "15:30"}" ${h == "14:00" || h == "15:00" ? "disabled" : ""}>${h}</button>`,
        )
        .join("")}</div><button type="button" class="cf">Marcar 15:30</button></div></div>`,
    zefa: () =>
      `<div class="s zef"><div class="hd"><b>Dona Zefa</b><span>Comida caseira, aberto até 22h</span></div><div class="ls">${ZEF.map(
        (z, i) =>
          `<div class="it">${im(z[1])}<div><b>${z[0]}</b>${rs(z[2])}</div><button type="button" data-z="${i}"></button></div>`,
      ).join("")}</div><div class="tt"><span>Ver pedido</span><span class="tv"></span></div></div>`,
  };
  $$(".ph[data-p]").forEach((e) => (e.innerHTML = P[e.dataset.p]()));

  $("#m-pru").innerHTML =
    `<div class="url">prumopilates.com.br</div><div class="s pru"><div class="pg">
<section class="hero1"><div class="a"><b class="lg">Prumo Pilates</b><b class="h">Uma hora por semana para as suas costas.</b><p>Pilates com até 4 alunos por turma e professora do seu lado. A primeira aula é por nossa conta.</p></div>${im("alonga", "Aluna se alongando no aparelho de pilates")}<div class="fm"><b>Agende sua<br>aula grátis</b><span class="cp">Seu nome</span><span class="cp">Seu WhatsApp</span><span class="cta">Quero minha aula grátis</span></div></section>
<section class="ben">${im("sala", "Estúdio claro com aparelhos de pilates de madeira")}<div><b class="h2">Por que treinar no Prumo</b>${BEN.map((b) => `<p><b>${b[0]}</b>${b[1]}</p>`).join("")}</div></section>
<section class="dep"><b class="h2">Quem já treina conta</b><div>${DEP.map((d) => `<p>${d[0]}<b>${d[1]}</b></p>`).join("")}</div></section>
<section class="pla"><b class="h2">Escolha quantas vezes por semana</b><div>${PLA.map((p, i) => `<div class="${i == 1 ? "on" : ""}"><span>${p[0]}</span><b>${p[1]}</b><span>por mês</span></div>`).join("")}</div></section>
<section class="fim"><div><b class="h">Sua primeira aula é grátis.</b><p>Deixe o seu WhatsApp e escolha o melhor horário.</p><span class="cta">Quero minha aula grátis</span></div>${im("aula", "Aluna apoiada na barra do aparelho")}</section></div><i class="sb"></i></div>`;

  /* as partes da landing page: a página do exemplo rola até a parte escolhida */
  const PT = ["Chamada", "Vantagens", "Depoimentos", "Oferta", "Contato"],
    pts = $(".pts");
  let tour = 0,
    visto = false;
  pts.insertAdjacentHTML(
    "beforeend",
    `<div>${PT.map((p, i) => `<button type="button" aria-pressed="${!i}">${p}</button>`).join("")}</div>`,
  );
  function parte(k) {
    if (!vivo) return;
    $$("button", pts).forEach((b, i) => {
      b.setAttribute("aria-pressed", i == k);
      if (i == k && pts.lastChild.scrollWidth > pts.lastChild.clientWidth)
        pts.lastChild.scrollTo({ left: b.offsetLeft - 20, behavior: "smooth" });
    });
    $$("#landing .pg").forEach((g) => {
      const v = g.parentNode.clientHeight;
      if (!v) return;
      g.style.setProperty("--v", v + "px");
      g.style.fontSize = "";
      for (let e = 0.95; e > 0.6 && [...g.children].some((s) => s.scrollHeight > v + 1); e -= 0.05)
        g.style.fontSize = e + "em";
      const t = g.offsetHeight;
      const y = Math.min(g.children[k].offsetTop, Math.max(0, t - v));
      g.style.transform = `translateY(${-y}px)`;
      const s = $(".sb", g.parentNode);
      if (s) {
        s.style.height = (v / t) * 100 + "%";
        s.style.top = (y / t) * 100 + "%";
      }
    });
  }
  $$("button", pts).forEach(
    (b, i) =>
      (b.onclick = () => {
        clearInterval(tour);
        parte(i);
      }),
  );
  function passeio() {
    if (visto || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    visto = true;
    let k = 0;
    tour = setInterval(() => {
      k++;
      parte(k % 5);
      if (k == 5) clearInterval(tour);
    }, 2600);
  }
  on(window, "resize", () =>
    parte($$("button", pts).findIndex((b) => b.getAttribute("aria-pressed") == "true")),
  );
  document.fonts?.ready.then(() => parte(0));

  /* catálogo */
  let cat = "Tudo";
  const sac = new Set([2]);
  $("#m-papel").innerHTML =
    `<div class="url">papeldeseda.com.br</div><div class="s pap"><div class="nv"><span class="lg">Papel de Seda</span><div class="ch">${["Tudo", "Cadernos", "Escrita", "Fitas", "Mesa"].map((c) => `<button type="button" data-c="${c}">${c}</button>`).join("")}</div><span class="sac" role="status"></span></div><div class="gr"></div></div>`;
  function pap() {
    const r = $("#m-papel");
    $$("[data-c]", r).forEach((b) => b.setAttribute("aria-pressed", b.dataset.c == cat));
    $(".sac", r).textContent = `Sacola: ${sac.size}`;
    $(".gr", r).innerHTML = PAP.map((p, i) =>
      cat != "Tudo" && p[3] != cat
        ? ""
        : `<div class="pr">${im(p[1], p[0])}<div class="i"><span><span class="n">${p[0]}</span><br><span class="v">${rs(p[2])}</span></span><button type="button" class="add ${sac.has(i) ? "on" : ""}" data-a="${i}" aria-label="${sac.has(i) ? "Tirar" : "Adicionar"} ${p[0]}">${sac.has(i) ? "✓" : "+"}</button></div></div>`,
    ).join("");
  }
  pap();
  $("#m-papel").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.c) cat = b.dataset.c;
    else {
      const i = +b.dataset.a;
      sac.has(i) ? sac.delete(i) : sac.add(i);
    }
    pap();
    $(
      b.dataset.c ? `[data-c="${b.dataset.c}"]` : `[data-a="${b.dataset.a}"]`,
      $("#m-papel"),
    )?.focus({ preventScroll: true });
  };

  /* vitrine */
  const CORES = [
    ["Roxo", "#5B2DB0", "#fff"],
    ["Vermelho", "#C3122F", "#fff"],
    ["Azul", "#0B5FA5", "#fff"],
    ["Amarelo", "#FFC928", "#1d1a22"],
    ["Preto", "#1d1a22", "#fff"],
  ];
  $(".sw").insertAdjacentHTML(
    "beforeend",
    CORES.map(
      (c, i) =>
        `<button type="button" style="--k:${c[1]}" aria-label="${c[0]}" aria-pressed="${!i}"></button>`,
    ).join(""),
  );
  $$(".sw button").forEach(
    (b, i) =>
      (b.onclick = () => {
        $$(".sw button").forEach((x) => x.setAttribute("aria-pressed", x == b));
        $$(".trio .sol").forEach((s) => {
          s.style.setProperty("--c", CORES[i][1]);
          s.style.setProperty("--ct", CORES[i][2]);
        });
      }),
  );

  /* agendamento */
  const ag = $("#m-nav");
  let sv = "Corte e barba",
    hr = "15:30";
  const dia = { "14:00": "Caio, corte", "15:00": "Davi, corte e barba", "17:00": "Téo, corte" };
  let meu = null;
  function agenda() {
    const d = { ...dia };
    if (meu) d[meu[0]] = "Você, " + meu[1].toLowerCase();
    $("#dia").innerHTML = Object.keys(d)
      .sort()
      .map(
        (h) =>
          `<li class="${meu && meu[0] == h ? "new" : ""}"><b>${h}</b><span>${d[h]}</span></li>`,
      )
      .join("");
  }
  agenda();
  ag.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.sv) sv = b.dataset.sv;
    if (b.dataset.hr) hr = b.dataset.hr;
    $$("[data-sv]", ag).forEach((x) => x.setAttribute("aria-pressed", x.dataset.sv == sv));
    $$("[data-hr]", ag).forEach((x) => x.setAttribute("aria-pressed", x.dataset.hr == hr));
    const c = $(".cf", ag);
    if (b == c) {
      meu = [hr, sv];
      agenda();
      c.textContent = `Marcado para ${hr}`;
    } else c.textContent = `Marcar ${hr}`;
  };

  /* cardápio */
  function zefa() {
    let t = 0;
    const l = [];
    ZEF.forEach((z, i) => {
      const q = cart[i] || 0;
      $$(`[data-z="${i}"]`).forEach((b) => {
        b.textContent = q || "+";
        b.classList.toggle("on", q > 0);
        b.setAttribute("aria-label", `Adicionar ${z[0]}, ${q} no pedido`);
      });
      if (q) {
        t += q * z[2];
        l.push(`<li><span>${q}x ${z[0]}</span><span>${rs(q * z[2])}</span></li>`);
      }
    });
    $$(".tv").forEach((e) => (e.textContent = rs(t)));
    $("#msg").innerHTML = l.length
      ? `<p><b>Novo pedido</b><br>Entrega na Rua das Flores, 120</p><ul>${l.join("")}</ul><p class="tot"><span>Total</span><span>${rs(t)}</span></p><p>Pagamento no Pix</p>`
      : `<p>Nenhum item ainda. Toque em + no cardápio.</p>`;
  }

  /* início: fila de celulares */
  const H = [
    ["sol", "Solária", "vitrine de acessórios"],
    ["nav", "Navalha & Prosa", "agendamento para barbearia"],
    ["zefa", "Dona Zefa", "cardápio digital"],
    ["pru", "Prumo Pilates", "landing page de pilates"],
    ["pap", "Papel de Seda", "catálogo de papelaria"],
  ];
  const strip = $(".strip");
  strip.innerHTML = H.map((h) => `<div class="ph">${P[h[0]]()}</div>`).join("");
  zefa();
  $("#m-zefa").onclick = (e) => {
    const b = e.target.closest("[data-z]");
    if (!b) return;
    const i = b.dataset.z;
    cart[i] = ((cart[i] || 0) + 1) % 4;
    zefa();
  };
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  let at = 0,
    run = !still.matches,
    tm;
  function fila() {
    $$(".ph", strip).forEach((p, i) => {
      const d = (i - at + 5) % 5,
        prev = d == 4;
      p.style.transform = prev
        ? "translateX(-34%) scale(.8)"
        : `translateX(${d ? 112 + (d - 1) * 92 : 0}%) scale(${d ? 0.84 : 1})`;
      p.style.opacity = prev ? 0 : d ? 0.5 : 1;
      p.style.zIndex = 5 - d;
    });
    $("#hcap").innerHTML = `<b>${H[at][1].replace("&", "&amp;")}</b>${H[at][2]}, exemplo fictício`;
  }
  function tic() {
    clearInterval(tm);
    if (run)
      tm = setInterval(() => {
        if (scrollY < innerHeight / 2 && !document.hidden) {
          at = (at + 1) % 5;
          fila();
        }
      }, 4500);
    const b = $("[data-h=p]");
    b.setAttribute("aria-label", run ? "Pausar a troca automática" : "Retomar a troca automática");
    $("path", b).setAttribute("d", run ? "M9 6v12M15 6v12" : "M8 5l11 7-11 7z");
  }
  $$("[data-h]").forEach(
    (b) =>
      (b.onclick = () => {
        if (b.dataset.h == "p") run = !run;
        else {
          at = (at + +b.dataset.h + 5) % 5;
          fila();
        }
        tic();
      }),
  );
  const pos = () => {
    if (!vivo) return;
    const t = $(".hero .txt");
    strip.style.setProperty(
      "--st",
      t.offsetTop + t.offsetHeight + $(".hero .ctl").offsetHeight + 24 + "px",
    );
  };
  fila();
  tic();
  pos();
  on(window, "resize", pos);
  document.fonts?.ready.then(pos);

  /* o botão clicado já escolhe a opção e escreve de qual exemplo a pessoa gostou */
  const sel = $("#s"),
    msg = $("#m");
  let auto = "";
  on(root, "click", (e) => {
    const a = e.target.closest("[data-pick]");
    if (!a) return;
    const p = a.dataset.pick,
      v = p == "Vitrine";
    $(`[value=${v ? "vitrine" : "personalizado"}]`, sel).click();
    if (!msg.value || msg.value == auto)
      msg.value = auto = v ? "" : "Tenho interesse em: " + p + ".";
  });

  /* ---------- uma tela por giro ---------- */
  const T = $$(".t"),
    rail = $(".rail");
  rail.innerHTML = T.map(
    (t) => `<a href="#${t.id}" aria-label="${t.dataset.name}"><span>${t.dataset.name}</span></a>`,
  ).join("");
  const mq = matchMedia("(min-width:1024px) and (min-height:560px) and (pointer:fine)");
  const ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2),
    y0 = (b) => Math.round(b.getBoundingClientRect().top + scrollY);
  const cur = () => {
    let k = 0;
    T.forEach((b, i) => {
      if (y0(b) <= scrollY + innerHeight * 0.45) k = i;
    });
    return k;
  };
  /* links antigos do site (#contato, #servicos...) levam à tela equivalente */
  const ALIAS = {
    contato: "orcamento",
    servicos: "landing",
    precos: "orcamento",
    sobre: "inicio",
    faq: "como",
    "como-funciona": "como",
    provas: "projetos",
  };
  const alvo = (h) => {
    let id = "";
    try {
      id = decodeURIComponent(String(h).replace(/^.*#/, ""));
    } catch {
      return null;
    }
    id = ALIAS[id] || id;
    return id ? root.querySelector("#" + CSS.escape(id)) : null;
  };
  let mov = false,
    ult = 0,
    forca = 0,
    pulo = 0;
  function ir(y) {
    const de = scrollY,
      t0 = performance.now(),
      id = ++pulo;
    if (still.matches) return scrollTo({ top: y, behavior: "instant" });
    mov = true;
    const f = () => {
      if (id == pulo) {
        scrollTo({ top: y, behavior: "instant" });
        mov = false;
        pulo++;
        if (vivo) marca();
      }
    };
    setTimeout(f, 820);
    requestAnimationFrame(function q(t) {
      if (id != pulo || !vivo) return;
      const p = Math.max(0, Math.min(1, (t - t0) / 680));
      scrollTo({ top: de + (y - de) * ease(p), behavior: "instant" });
      p < 1 ? requestAnimationFrame(q) : f();
    });
  }
  const passo = (d) => {
    const n = T[cur() + d];
    if (n) ir(y0(n));
  };
  on(
    window,
    "wheel",
    (e) => {
      if (!mq.matches || e.ctrlKey || e.shiftKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX))
        return;
      e.preventDefault();
      const f = Math.abs(e.deltaY),
        novo = e.timeStamp - ult > 180 || (f > forca * 1.6 && f > 30);
      ult = e.timeStamp;
      forca = f;
      if (!mov && novo) passo(Math.sign(e.deltaY));
    },
    { passive: false },
  );
  on(window, "keydown", (e) => {
    if (
      !mq.matches ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target.closest("input,select,textarea")
    )
      return;
    if (e.key == " " && e.target.closest("button,a,summary")) return;
    const d = {
      PageDown: 1,
      ArrowDown: 1,
      PageUp: -1,
      ArrowUp: -1,
      " ": e.shiftKey ? -1 : 1,
    }[e.key];
    if (e.key == "Home" || e.key == "End") {
      e.preventDefault();
      return ir(y0(e.key == "Home" ? T[0] : T.at(-1)));
    }
    if (d) {
      e.preventDefault();
      if (!mov) passo(d);
    }
  });
  on(root, "click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const t = alvo(a.getAttribute("href"));
    if (!t) return;
    e.preventDefault();
    fecha();
    history.replaceState(null, "", a.getAttribute("href"));
    ir(y0(t));
    if (a.dataset.pick) setTimeout(() => vivo && $("#n").focus({ preventScroll: true }), 850);
  });
  on(window, "hashchange", () => {
    const t = alvo(location.hash);
    if (t) ir(y0(t));
  });
  let rz;
  on(window, "resize", () => {
    const k = ativo;
    clearTimeout(rz);
    rz = setTimeout(
      () => mq.matches && k >= 0 && scrollTo({ top: y0(T[k]), behavior: "instant" }),
      120,
    );
  });
  let ativo = -1;
  function marca() {
    const k = cur();
    if (k == ativo) return;
    ativo = k;
    const t = T[k];
    root.dataset.tone = t.dataset.tone;
    if (t.id == "landing") passeio();
    $$("a", rail).forEach((a, i) =>
      i == k ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"),
    );
    $$(".top [data-nav]").forEach((a) =>
      a.dataset.nav == t.dataset.g
        ? a.setAttribute("aria-current", "true")
        : a.removeAttribute("aria-current"),
    );
  }
  const h0 = location.hash && alvo(location.hash);
  if (h0) {
    const v = () => scrollTo({ top: y0(h0), behavior: "instant" });
    v();
    on(window, "load", v);
  }
  on(window, "scroll", marca, { passive: true });
  marca();
  const bg = $(".burger"),
    mn = $("#menu");
  function fecha() {
    mn.classList.remove("on");
    bg.setAttribute("aria-expanded", false);
    bg.textContent = "Menu";
  }
  bg.onclick = () => {
    const o = mn.classList.toggle("on");
    bg.setAttribute("aria-expanded", o);
    bg.textContent = o ? "Fechar" : "Menu";
  };
  on(window, "keydown", (e) => {
    if (e.key == "Escape" && mn.classList.contains("on")) {
      fecha();
      bg.focus();
    }
  });

  return () => {
    vivo = false;
    pulo++;
    clearInterval(tm);
    clearInterval(tour);
    clearTimeout(rz);
    fim.forEach((f) => f());
  };
}
