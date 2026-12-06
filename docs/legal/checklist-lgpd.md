> **RASCUNHO, SUJEITO A REVISÃO JURÍDICA. Não é parecer jurídico nem afirma conformidade.** Levantamento para um advogado humano.

# Checklist LGPD — formulário de orçamento (codenes)

## Verificado no código (06/12/2026)
- Campos: nome, WhatsApp, serviço (`segment`), mensagem; existe também `instagram` no insert (conferir se aparece no formulário).
- Destino: tabela `leads` no Neon (Postgres).
- Aceite: checkbox "Autorizo a Codenes a usar meu nome e WhatsApp apenas para responder a este orçamento." **Sem link para política.** Validado só no navegador (`contact.tsx`).
- O aceite **não é gravado** (sem data/hora/versão do texto): dificulta comprovar consentimento.
- Cookies/storage: localStorage `codenes-theme`; cookie `sidebar_state` (componente de UI); Google Fonts externo. Sem GA/Plausible instalados (só gancho em `src/lib/analytics.ts`).
- Não verifiquei: logs da Cloudflare/Neon, região do banco, backups, quem tem acesso ao banco.

## Checklist
| # | Item | Situação | Quem |
|---|---|---|---|
| 1 | Definir controlador (MEI/CNPJ) e e-mail do titular | Pendente | Dono |
| 2 | Publicar política e linkar no checkbox e no rodapé | Pendente | Zeca, após texto aprovado |
| 3 | Base legal (consentimento vs. procedimentos preliminares a contrato) | A confirmar com advogado | Advogado |
| 4 | Gravar prova do aceite (data/hora, versão do texto) | Não existe | Zeca |
| 5 | Validar aceite também no servidor | Não existe (Tuco já avaliando) | Zeca |
| 6 | Prazo de retenção e rotina de exclusão | Indefinido | Dono + advogado |
| 7 | Canal e prazo para pedidos do titular | Pendente | Dono |
| 8 | Operadores (Neon, Cloudflare, Meta) e transferência internacional | A confirmar com advogado | Advogado |
| 9 | Dados sensíveis/de terceiros na mensagem livre: aviso no campo | Sem aviso | Zeca |
| 10 | Analytics: se instalar, atualizar política e avaliar banner de cookies | Não instalado | Dono/Duda |
| 11 | Google Fonts: hospedar localmente evitaria envio de IP ao Google | Opcional | Zeca |
| 12 | WhatsApp: usar o número só para responder o orçamento; não adicionar em listas/difusão sem consentimento próprio | Regra interna | Dono |
| 13 | Registro simples das operações de tratamento | Pendente | Dono |
| 14 | Plano para incidente de segurança (quem avisa quem) | Pendente | Dono + advogado |
| 15 | Controle de acesso ao Neon (quem tem a senha, rotação) | Não verificado | Dono/Zeca |

## Perguntas para o advogado
1. Qual base legal usar para orçamento por formulário e conversa no WhatsApp?
2. Um MEI precisa de encarregado (DPO)? Qual contato publicar?
3. Prazo de retenção razoável para leads que não fecharam?
4. Como redigir a transferência internacional (Neon/Cloudflare/Meta)?
5. É preciso banner de cookies só com localStorage de tema e Google Fonts?
6. Posso reutilizar o contato para ofertas futuras? Em que condições?
7. Texto do aviso do checkbox: o atual basta?
