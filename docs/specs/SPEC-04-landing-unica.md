# SPEC-04 Landing única

Status: implementada (imagens novas pendentes). Design em `docs/design-landing-unica.md` (v2).

## Requisitos

- Uma página em `/` com seções por âncora: início, serviços, como funciona, provas (some se vazia), preços, sobre, FAQ, contato.
- 5 serviços em `src/content/pt.ts` (`tier` main/secondary). Preços (`priceFrom`, `priceLabel`, `priceNote`, `monthly`) são propostas do Nico, editáveis ali. Sem `priceFrom`: "Consulte".
- Não afirmar "sem fidelidade" sem confirmação do dono.
- `/servicos`, `/servicos/*`, `/sobre`, `/faq`, `/contato` redirecionam 301 para a âncora.
- Botões de WhatsApp com mensagem do serviço; evento `whatsapp_click` (gtag/plausible, se existirem).
- Preços aparecem só na seção Preços (v3). Frase "Sites sem fidelidade; contratos específicos podem ter condições próprias." junto ao preço.
- Formulário: nome, WhatsApp, serviço, mensagem opcional (com aviso de não enviar dados sensíveis), honeypot oculto e aceite LGPD com link para `/privacidade`. O servidor exige `consent: true` e grava `consent_at` e `consent_version` (migration 0001). Rate limit simples por IP (5 por 10 min, em memória), corpo até 4 KB e log JSON de erro sem dados pessoais. Campo Instagram removido (a coluna `instagram` segue no banco, sem uso).

## Aceite

`make ci` verde; redirects respondem 301; menu destaca a seção visível.

## Pendências

Imagens `landing-pages`, `oficina`, `sites-institucionais`, hero e `og:image`; texto/link da política de privacidade (revisão do Lalo); prints das provas; confirmar preços e "sem fidelidade".
