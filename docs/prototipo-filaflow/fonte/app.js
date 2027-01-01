const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* menu */
const mb=$(".mb"),nv=$("#menu"),menu=a=>{nv.classList.toggle("on",a);mb.setAttribute("aria-expanded",a)};
mb.onclick=()=>menu(!nv.classList.contains("on"));nv.onclick=()=>menu(false);addEventListener("keydown",e=>{if(e.key=="Escape"&&nv.classList.contains("on")){menu(false);mb.focus()}});
["#doc","#priv","#entrar"].forEach(h=>$$(`a[href="${h}"]`).forEach(a=>a.onclick=e=>e.preventDefault()));

/* a fila: a da frente sai, as outras andam */
const T=[["Revisar proposta do cliente","Trabalho","#10B981"],["Responder e-mails da semana","Trabalho","#10B981"],["Marcar consulta","Casa","#F97316"],["Atualizar documentação","Trabalho","#10B981"],["Estudar inglês","Estudo","#0EA5E9"],["Pagar a internet","Casa","#F97316"]];
const L=[0,1,.94,.88,.82,.76],B=["#fff","#342ba6","#3a31b4","#4037c3","#453cd1","#4a41dc"];
const F=$("#fila");let ts=[],feitas=0,ocup=false;
function posicoes(){let x=0;ts.forEach((e,i)=>{const s=e.style,k=Math.min(i,5);s.setProperty("--b",B[k]);s.setProperty("--z",9-i);
 /* uma tira só: cada parte entra 20px por baixo da anterior */
 s.setProperty("--w",i?`calc(var(--w1)*${L[k]} + 20px)`:"var(--w0)");s.setProperty("--x",i?`calc(var(--w0) + var(--w1)*${x.toFixed(2)} - 20px)`:"0px");if(i)x+=L[k];
 e.classList.toggle("f",!i);$(".n",e).textContent=i?i+1+"º":"Agora";$("button",e).tabIndex=i?-1:0})}
function comecar(foco){feitas=0;F.innerHTML=T.map((t,i)=>`<div class="tk"><span class="n"></span><p class="t"><span>${t[0].replace("e-mails",'<span class="nb">e-mails</span>')}</span></p><span class="q" style="--q:${t[2]}">${t[1]}</span>${mini(i)}<div class="ba"><button class="bt" aria-label="Concluir: ${t[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Concluir</button><span class="dica"></span></div></div>`).join("");ts=$$(".tk",F);ts.forEach(e=>$("button",e).onclick=concluir);posicoes();conta();if(foco)$("button",ts[0]).focus({preventScroll:true})}
const feito=()=>feitas+(feitas==1?" concluída hoje":" concluídas hoje");
function conta(){if(ts[0])$(".dica",ts[0]).textContent=feitas?feito():"É um exemplo. Clique e a fila anda."}
function concluir(){if(ocup)return;ocup=true;const e=ts.shift();e.classList.add("ok");
 setTimeout(()=>{e.classList.add("sai");feitas++;if(ts.length){posicoes();conta();$("button",ts[0]).focus({preventScroll:true});$("#aviso").textContent="Tarefa concluída. Próxima: "+$(".t",ts[0]).textContent}
  setTimeout(()=>{e.remove();ocup=false;if(!ts.length){F.innerHTML=`<div class="vaz"><b>Fila vazia. É isso que a gente quer.</b><button class="bt claro">Recomeçar exemplo</button><p>${feito()}</p></div>`;const b=$("button",F);b.onclick=()=>comecar(true);b.focus({preventScroll:true});$("#aviso").textContent="Tarefa concluída. Fila vazia."}},calmo?0:520)},calmo?0:360)}

/* plantas do Pomodoro: os mesmos desenhos do app */
const O="var(--illus-outline)",el=(x,y,a,b,f,s="",t="")=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s?`stroke="${O}" stroke-width="${s}"`:""} ${t?`transform="rotate(${t})"`:""}/>`;
const rosto=(x,y,z,m)=>{const l='stroke="var(--illus-eye)" stroke-width="1.3" stroke-linecap="round" fill="none"';return `<g transform="translate(${x} ${y}) scale(${z})">`+(m?`<path d="M-5.5 -2.5 l3.2 3.2 M-2.3 -2.5 l-3.2 3.2 M2.3 -2.5 l3.2 3.2 M5.5 -2.5 l-3.2 3.2" ${l}/><path d="M-2.2 5.2 q2.2 -2.4 4.4 0" ${l}/>`:el(-3.8,0,1.5,2,"var(--illus-eye)")+el(3.8,0,1.5,2,"var(--illus-eye)")+el(-3.3,-.8,.6,.6,"#fff")+el(4.3,-.8,.6,.6,"#fff")+el(-6.6,3.4,1.9,1.9,"var(--illus-blush)")+el(6.6,3.4,1.9,1.9,"var(--illus-blush)")+`<path d="M-2 3 q2 3 4 0" ${l}/>`)+"</g>"};
const caule=d=>`<path d="${d}" stroke="${O}" stroke-width="4.6" stroke-linecap="round" fill="none"/><path d="${d}" stroke="var(--illus-leaf-dark)" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
const fo=(d,f="var(--illus-leaf)")=>`<path d="${d}" fill="${f}" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>`;
const C=[[32,24,15],[20,31,9.5],[44,31,9.5],[25,15,8],[39,15,8]];
const D={planta:m=>caule("M32 38 C32 32 32 28 32 23")+fo("M32 31 C22 31 16.5 25 17.5 17 C26 17 31 22 32 31 Z")+fo("M32 27 C40 27 46.5 22 46 14 C38 14 33 19 32 27 Z")+'<path d="M31 29 C27 26 23 22 20 19 M33 25 C37 22 41 19 43 16" stroke="var(--illus-leaf-dark)" stroke-linecap="round" fill="none"/>'+fo("M20.5 43 H43.5 L40.5 56 H23.5 Z","var(--illus-pot)")+`<rect x="18" y="37" width="28" height="6.5" rx="2.5" fill="var(--illus-pot)" stroke="${O}" stroke-width="1.6"/>`+rosto(32,49.5,.85,m),
arvore:m=>fo("M24 56 C26 47 27 41 27.5 35 L36.5 35 C37 41 38 47 40 56 Z","var(--illus-trunk)")+C.map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${O}" stroke="${O}" stroke-width="3.2"/>`).join("")+C.map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="var(--illus-leaf)"/>`).join("")+el(25,21,2.6,1.4,"var(--illus-leaf-dark)","","-30 25 21")+el(39,18,2.6,1.4,"var(--illus-leaf-dark)","","25 39 18")+el(31,31,2.6,1.4,"var(--illus-leaf-dark)","","-15 31 31")+el(40,28,1.7,1.7,"var(--illus-spot)")+el(21,27,1.7,1.7,"var(--illus-spot)")+el(33,14,1.5,1.5,"var(--illus-spot)")+rosto(32,45,.7,m),
flor:m=>caule("M32 56 C32 48 32 40 32 29")+el(24,46,7.5,3.8,"var(--illus-leaf)",1.5,"-28 24 46")+el(40.5,42,7.5,3.8,"var(--illus-leaf)",1.5,"28 40.5 42")+[0,45,90,135,180,225,270,315].map(a=>el(32,12.5,5.2,7.4,"var(--illus-petal)",1.4,a+" 32 20")).join("")+`<circle cx="32" cy="20" r="8.6" fill="var(--illus-face)" stroke="${O}" stroke-width="1.5"/>`+rosto(32,20.2,.9,m)};
/* uma planta por tarefa, sentada na borda do cartão da frente */
function mini(i){const k=["planta","flor","arvore"][i%3];return `<svg class="pla" viewBox="10 6 44 53" aria-hidden="true">${el(32,56,17,2.2,"#e3e5fb")}${D[k](false)}</svg>`}
comecar();
const NM={planta:"Pingo",arvore:"Ramo",flor:"Solzinho"};let tipo="planta",morta=false;const mn=$("#min");
function desenha(){const v=+mn.value,p=v/25,sem=!morta&&p<.2;mn.style.setProperty("--v",p*100+"%");$("#rel").textContent=String(v).padStart(2,"0")+":00";mn.setAttribute("aria-valuetext",v+" de 25 minutos");
 const sv=`<svg viewBox="8 2 48 58" role="img" aria-label="${NM[tipo]}${morta?", murcha":sem?", ainda semente":v==25?", completa":", crescendo"}">${el(32,56,20,2.6,"#cfd3f5")}${sem?el(32,53.5,6,3.2,"var(--illus-trunk)",1.2)+el(32,51,2.6,3.4,"var(--illus-leaf)",1.2):""}<g class="c" style="transform-origin:32px 56px;transform:${morta?"rotate(16deg) scale(.7)":`scale(${.4+.6*p})`};${morta?"filter:grayscale(1) brightness(.85);opacity:.8":""}" ${sem?'opacity="0"':""}>${D[tipo](morta)}</g></svg>`;
 const P=$("#planta"),ch=tipo+morta+sem,g=$("g.c",P);if(P.dataset.c==ch&&g)g.style.transform=`scale(${.4+.6*p})`;else{P.innerHTML=sv;P.dataset.c=ch}
 const f=25-v;$("#parar").textContent=morta?"Tentar de novo":"Parar agora";$("#parar").hidden=!morta&&(v==0||v==25);$("#st").textContent=morta?`A planta morreu. Faltava${f==1?" 1 minuto":"m "+f+" minutos"}.`:v==25?"Bloco completo. Hora da pausa.":v==0?"Arraste para começar o foco.":""}
mn.oninput=()=>{morta=false;desenha()};$("#parar").onclick=()=>{morta=!morta;if(!morta)mn.value=0;desenha();if(!morta)mn.focus()};
$$(".esc button").forEach(b=>b.onclick=()=>{tipo=b.dataset.k;morta=false;$$(".esc button").forEach(c=>c.setAttribute("aria-pressed",c==b));desenha()});desenha();

/* reunião: aprovar ou não */
const S=$("#sug");function sugere(f){S.innerHTML='<p>Tarefa sugerida<strong>Mandar o contrato até quinta</strong></p><div><button class="bt">Pôr na fila</button><button class="bt sec">Descartar</button></div>';$$("button",S).forEach((b,i)=>b.onclick=()=>{S.innerHTML=`<p role="status">${i?"Descartada":"Entrou na fila Trabalho"}<strong>${i?"Nada entra sem você aprovar.":"Mandar o contrato até quinta"}</strong></p><div><button class="bt sec">Ver de novo</button></div>`;const r=$("button",S);r.onclick=()=>sugere(1);r.focus()});if(f)$("button",S).focus()}sugere();

/* pedido de acesso (protótipo: nada é enviado) */
const fm=$("form"),em=$("#em");fm.onsubmit=e=>{e.preventDefault();const v=em.value.trim(),b=$("button",fm);if(!/^\S+@\S+\.\S+$/.test(v)){em.setAttribute("aria-invalid",true);$("#er").textContent=v?"Confira o e-mail. Ele precisa ter @ e um final, como .com.":"Escreva o seu e-mail.";em.focus();return}
 b.disabled=true;b.textContent="Enviando…";setTimeout(()=>{const d=document.createElement("div");d.setAttribute("role","status");d.innerHTML='<p class="ok">Pedido recebido.</p><p></p>';d.lastChild.textContent=`Guardamos o e-mail ${v}. Quando houver vaga, você pode receber o convite nele.`;fm.replaceWith(d);$("#nota").textContent="Protótipo: nenhum e-mail foi enviado."},700)};
em.oninput=()=>{em.removeAttribute("aria-invalid");$("#er").textContent=""};
