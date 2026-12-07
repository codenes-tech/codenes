/**
 * Regra de scroll inicial: ao abrir ou recarregar o site SEM #hash, a página começa no topo.
 * O TanStack Router guarda o scroll por entrada de histórico em sessionStorage e o restaura ao
 * recarregar ou reabrir a mesma URL na mesma aba, o que leva o visitante direto para o meio da
 * página (ex.: seção Sobre). Voltar/avançar do navegador continua restaurando a posição, e
 * links com #hash continuam levando à seção.
 *
 * Roda como script inline no <head>, antes do script de restauração do router.
 */
export const SCROLL_STORAGE_KEY = "tsr-scroll-restoration-v1_3";

export const INITIAL_SCROLL_SCRIPT = `(function(){try{var n=performance.getEntriesByType("navigation")[0];if((n&&n.type==="back_forward")||location.hash)return;var k=history.state&&history.state.__TSR_key;var s=JSON.parse(sessionStorage.getItem("${SCROLL_STORAGE_KEY}")||"{}");if(k&&s[k]){delete s[k];sessionStorage.setItem("${SCROLL_STORAGE_KEY}",JSON.stringify(s))}history.scrollRestoration="manual";scrollTo(0,0)}catch(e){}})()`;
