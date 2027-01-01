const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// u: endereço no ar; r: repositório público; e: em desenvolvimento
const P=[
{n:"InHouseBank",i:"img/t_inhousebank.webp",d:"Controle financeiro pessoal: o salário é dividido em caixinhas, e uma pode emprestar para a outra.",q:"Mais de 160 arquivos de teste",t:"React, TypeScript, Postgres, Cloudflare Workers",u:"https://inhousebank.codenes.com.br",r:"in-house-bank-full"},
{n:"Recorta34",i:"img/t_recorta34.webp",d:"Foto 3x4 pronta para imprimir, direto no navegador: a imagem não sai do aparelho.",q:"8 arquivos de teste",t:"React, TypeScript, TanStack Start, Cloudflare Workers",u:"https://recorta34.codenes.com.br",r:"recorta34"},
{n:"FilaFlow",i:"img/t_filaflow.webp",e:1,d:"Fila pessoal de demandas organizada por prioridade, com projetos e timer Pomodoro.",q:"27 arquivos de teste",t:"React, TypeScript, Hono, PostgreSQL"},
{n:"InseminaAI",i:"img/t_inseminaai.webp",e:1,d:"Registro e controle de inseminações bovinas, feito para inseminadores autônomos.",q:"35 arquivos de teste",t:"React, TypeScript, PostgreSQL",u:"https://inseminaai.codenes.com.br",r:"inseminaai"},
{n:"Hello Vitrine",i:"img/t_hellovitrine.webp",e:1,d:"Loja virtual pronta: o lojista coloca fotos e preços, manda o link e recebe o pedido pelo WhatsApp.",q:"95 arquivos de teste",t:"React, TypeScript, TanStack Start, Postgres"},
{n:"Codenes",i:"img/t_codenes.webp",d:"Site de serviços: landing pages, sites e cardápios digitais com pedido pelo WhatsApp.",q:"8 arquivos de teste",t:"React, TypeScript, TanStack Start, Postgres, Cloudflare Workers",u:"https://codenes.com.br"}];
const nova='target="_blank" rel="noopener"',palco=$("#palco"),lista=$("#lista");
lista.innerHTML=P.map((p,i)=>`<button role="tab" id="t${i}" aria-controls="p${i}">${p.n}</button>`).join("");
palco.innerHTML=P.map((p,i)=>{const im=`<img src="${p.i}" width="1280" height="698" alt="Tela inicial do ${p.n}">`;
return `<article class="pn" id="p${i}">${p.u?`<a class="im" href="${p.u}" ${nova} tabindex="-1" aria-hidden="true">${im}</a>`:`<div class="im">${im}</div>`}<h3>${p.n}</h3><p class="d">${p.d}</p><p class="st"><b>${p.q}</b>. ${p.t}</p><div class="ls">${p.u?`<a class="lk" href="${p.u}" ${nova} aria-label="Abrir projeto ${p.n}">Abrir projeto</a>`:""}${p.r?`<a class="lk" href="https://github.com/codenes-labs/${p.r}" ${nova} aria-label="Ver código do ${p.n}">Ver código</a>`:""}${p.e?"<span>Em desenvolvimento</span>":""}</div></article>`}).join("");
const T=$$("button",lista),N=$$(".pn"),peq=matchMedia("(max-width:699px)");let at=0;
function mostra(i){at=(i+P.length)%P.length;T.forEach((b,k)=>{b.setAttribute("aria-selected",k==at);b.tabIndex=k==at?0:-1});N.forEach((n,k)=>n.classList.toggle("on",k==at))}
T.forEach((b,i)=>b.onclick=()=>{mostra(i);zera()});
lista.onkeydown=e=>{const n={ArrowDown:at+1,ArrowRight:at+1,ArrowUp:at-1,ArrowLeft:at-1,Home:0,End:P.length-1}[e.key];if(n===undefined)return;e.preventDefault();mostra(n);zera();T[at].focus()};
const papeis=()=>N.forEach((n,i)=>{if(peq.matches){n.removeAttribute("role");n.removeAttribute("aria-labelledby")}else{n.setAttribute("role","tabpanel");n.setAttribute("aria-labelledby","t"+i)}});peq.onchange=papeis;papeis();mostra(0);
/* celular: passar para o lado */
const passo=()=>N[1].offsetLeft-N[0].offsetLeft,onde=()=>palco.scrollLeft+palco.clientWidth>=palco.scrollWidth-4?P.length-1:Math.round(palco.scrollLeft/passo());
const conta=()=>{if(!peq.matches)return;const i=onde();const t=i+1+" de "+P.length;if($("#qual").textContent!=t)$("#qual").textContent=t;$("#ant").disabled=i==0;$("#prox").disabled=i==P.length-1};
let vai=0,tv;palco.addEventListener("scroll",()=>{conta();clearTimeout(tv);tv=setTimeout(()=>vai=onde(),160)},{passive:true});
const anda=d=>{vai=Math.max(0,Math.min(P.length-1,vai+d));palco.scrollTo({left:vai*passo(),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};$("#ant").onclick=()=>{fala(1);anda(-1);zera()};$("#prox").onclick=()=>{fala(1);anda(1);zera()};
function fala(s){$("#qual").setAttribute("aria-live",s?"polite":"off")} // leitor de tela só ouve a troca feita pela pessoa
/* projetos alternando sozinhos: o anel dá a volta em 7 s e chama o próximo */
const anel=$(".anel"),au=$("#auto"),secP=$("#projects"),motivo={botao:false,fora:true,lendo:false,foco:false};
function estado(){anel.classList.toggle("para",Object.values(motivo).some(Boolean))}
function zera(){anel.classList.remove("gira");void anel.offsetWidth;anel.classList.add("gira")}
anel.onanimationend=()=>{fala(0);if(peq.matches)anda(vai==P.length-1?-vai:1);else mostra(at+1);zera()};
au.onclick=()=>{const p=motivo.botao=!motivo.botao;$(".tx",au).textContent=p?"Continuar":"Pausar";$("path",au).setAttribute("d",p?"M9 6.5v11l8.5-5.5z":"M9 7v10M15 7v10");estado()};
new IntersectionObserver(e=>{motivo.fora=!e[0].isIntersecting;estado()},{threshold:.45}).observe(secP);
palco.addEventListener("pointerover",e=>{motivo.lendo=e.pointerType=="mouse"&&!!e.target.closest(".d,.st,.ls");estado()});palco.addEventListener("pointerleave",()=>{motivo.lendo=false;estado()});
palco.addEventListener("pointerdown",e=>{if(e.pointerType!="mouse")zera()});
secP.addEventListener("focusin",e=>{motivo.foco=!e.target.closest("#auto")&&e.target.matches(":focus-visible");estado()});secP.addEventListener("focusout",()=>{motivo.foco=false;estado()});
zera();estado();
const K=[["Testes e qualidade","Playwright|Bruno|Insomnia|K6|Vitest|Swagger|SonarQube|Automação de testes com Python"],["Tecnologias dos projetos que testo","TypeScript|Node.js|PHP|Delphi|Go|Python|Flutter"],["Dados","SQL Server|PostgreSQL|MySQL|Firebird"],["Cloud e DevOps","GCP|Docker|Contêineres|Kubernetes|Linux|GitHub Actions"],["Desenvolvimento assistido por IA","Claude Code|agentes, skills e SDD"],["Ferramentas","Git|GitHub"]];
$("#linhas").innerHTML=K.map(([a,b],i)=>{const v=b.split("|");return `<div><dt>${a}</dt><dd>${v.map((x,j)=>`<span>${x}${j<v.length-1?",":""}</span>`).join(" ")}</dd></div>`}).join("");

/* avisos */
let ta;const av=$("#aviso");function avisa(t){av.textContent=t;av.classList.add("v");clearTimeout(ta);ta=setTimeout(()=>av.classList.remove("v"),5000)}
$("#en").onclick=()=>avisa("A versão em inglês continua no site. Este protótipo mostra só o português.");
$$("[data-cv]").forEach(a=>a.onclick=e=>{e.preventDefault();avisa("No site, este link abre o PDF do currículo.")});

/* tema e menu */
const H=$("#topo"),R=document.documentElement;
function tema(t){R.dataset.t=t?"e":"c";$("#tema").setAttribute("aria-label",t?"Ativar modo claro":"Ativar modo escuro")}
let es=false;try{es=localStorage.tema=="e"}catch{}if(/#escuro/.test(location.hash))es=true;tema(es);
$("#tema").onclick=()=>{es=!es;tema(es);try{localStorage.tema=es?"e":"c"}catch{}};
const mb=$("#menu");function menu(a){H.classList.toggle("ab",a);mb.setAttribute("aria-expanded",a);mb.setAttribute("aria-label",a?"Fechar menu":"Abrir menu");$("path",mb).setAttribute("d",a?"M6 6l12 12M18 6L6 18":"M4 8h16M4 16h16");document.body.style.overflow=a?"hidden":""}
mb.onclick=()=>menu(!H.classList.contains("ab"));$$("#nav a").forEach(a=>a.addEventListener("click",()=>menu(false)));
addEventListener("keydown",e=>{if(e.key=="Escape"&&H.classList.contains("ab")){menu(false);mb.focus()}});matchMedia("(min-width:1120px)").onchange=()=>menu(false);
const rola=()=>{H.classList.toggle("cheio",scrollY>40);let at="";$$("main section").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)at=s.id});$$("#nav a").forEach(a=>a.hash=="#"+at?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))};addEventListener("scroll",rola,{passive:true});rola();

/* uma virada da roda do mouse (ou tecla) = próxima tela */
const grande=matchMedia("(min-width:700px)"),calmo=matchMedia("(prefers-reduced-motion:reduce)"),S=$$("main section");let alvo=null,tAlvo=0,tPulo=0,tRoda=0,ult=0,soma=0;
const fim=()=>R.scrollHeight-innerHeight;
function pula(s){const y=alvo!==null&&performance.now()-tAlvo<1200?alvo:scrollY,V=innerHeight,tops=S.map(x=>Math.round(x.getBoundingClientRect().top+scrollY));
let i=0;tops.forEach((t,k)=>{if(t<=y+4)i=k});const base=i+1<S.length?tops[i+1]:R.scrollHeight;let n;
if(s>0)n=base-(y+V)>24?Math.min(y+V*.8,base-V):base;
else if(y-tops[i]>24)n=Math.max(tops[i],y-V*.8);else if(i>0){const alt=tops[i]-tops[i-1];n=tops[i]-Math.max(V,0);if(alt<=V+24)n=tops[i-1]}else n=0;
n=Math.max(0,Math.min(fim(),n));if(Math.abs(n-scrollY)<2)return;alvo=n;tAlvo=tPulo=performance.now();scrollTo({top:n,behavior:calmo.matches?"instant":"smooth"})}
const livre=()=>!grande.matches||$("dialog[open]")||H.classList.contains("ab");
addEventListener("scrollend",()=>alvo=null);
addEventListener("wheel",e=>{if(livre()||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();
const t=performance.now(),d=e.deltaY*(e.deltaMode?33:1),a=Math.abs(d),gap=t-tRoda,novo=gap>90||(a>=ult&&a>=8);if(gap>200||d*soma<0)soma=0;tRoda=t;ult=a;
if(t-tPulo<700||(!novo&&soma==0))return;soma+=d;if(Math.abs(soma)>=30){soma=0;pula(Math.sign(d))}},{passive:false});
addEventListener("keydown",e=>{if(livre()||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.target.closest("input,select,textarea,[role=tablist]"))return;if(e.key==" "&&e.target.closest("button,a"))return;
const s={ArrowDown:1,PageDown:1," ":e.shiftKey?-1:1,ArrowUp:-1,PageUp:-1}[e.key];if(!s)return;e.preventDefault();if(performance.now()-tPulo>400)pula(s)});

/* experiência em detalhes, em outra tela; o voltar do navegador também fecha */
const X=$("#det");let hist=false;
function abre(){X.showModal();X.scrollTop=0;$("#dett").focus({preventScroll:true})}
$("#abre").onclick=e=>{e.preventDefault();if(X.open)return;try{history.pushState({d:1},"","#detalhes");hist=true}catch{}abre()};
$("#volta").onclick=()=>X.close();X.onclose=()=>{if(hist){hist=false;history.back()}$("#abre").focus({preventScroll:true})};
addEventListener("popstate",()=>{if(X.open&&location.hash!="#detalhes"){hist=false;X.close()}});if(location.hash=="#detalhes")abre();

/* e-mail */
$("#copia").onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText("wesleynunes.dev@gmail.com");b.textContent="Copiado";avisa("E-mail copiado.")}catch{avisa("Não deu para copiar. Selecione o e-mail e copie.")}setTimeout(()=>b.textContent="Copiar e-mail",2500)};

/* freelancer */
const D=$("#dlg"),fm=$("#fm"),pr=$("#pronto");
$("#free").onclick=()=>{fm.hidden=false;pr.hidden=true;D.showModal()};$("#fecha").onclick=$("#ok").onclick=()=>D.close();D.onclick=e=>{if(e.target==D)D.close()};D.onclose=()=>$("#free").focus();
const erro=(c,m)=>{const v=!c.value.trim();c.setAttribute("aria-invalid",v);$(m).hidden=!v;return v};
$("#no").oninput=e=>{if(e.target.ariaInvalid=="true")erro(e.target,"#eno")};$("#de").oninput=e=>{if(e.target.ariaInvalid=="true")erro(e.target,"#ede")};
fm.onsubmit=e=>{e.preventDefault();const a=erro($("#no"),"#eno"),b=erro($("#de"),"#ede");if(a)return $("#no").focus();if(b)return $("#de").focus();
$("#msg").textContent=["Olá, Nunes! Vim pelo seu portfólio.","Nome: "+$("#no").value.trim(),$("#em").value.trim()&&"Empresa: "+$("#em").value.trim(),"Serviço: "+$("#se").value,"Detalhes: "+$("#de").value.trim()].filter(Boolean).join("\n");fm.hidden=true;pr.hidden=false;pr.focus()};
