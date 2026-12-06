> **RASCUNHO, SUJEITO A REVISÃO JURÍDICA. Não é parecer jurídico nem afirma conformidade.** Levantamento para um advogado humano.

# Checklist LGPD — codenes (atualizado 06/12/2026)

## Verificado no código
- Formulário grava em `leads` (Neon): nome, telefone, serviço (`segment`), mensagem, `consent_at` e `consent_version` (`2026-12-06-rascunho`). Coluna `instagram` existe, mas o campo saiu do formulário.
- Há campo-isca anti-spam (`website`) e limite de envios por IP em memória (IP não vai ao banco).
- Assistente de mensagem (roteiro fixo): segundo a spec da Pipa e o pedido do Teco, nome e negócio só montam a URL do WhatsApp, sem rede e sem gravação. **Reverificar após a implementação do Zeca** (Tuco valida).
- Armazenamento local: `codenes-theme` (localStorage), `codenes-wa-balloon` (localStorage, 60 dias), cookie `sidebar_state` (7 dias). Fontes Figtree e Syne hospedadas no próprio site (sem requisição ao Google, informado pelo Zeca). Sem analytics/pixel (só o gancho em `src/lib/analytics.ts`, inativo).
- Não verifiquei: logs da Cloudflare/Neon, região do banco, backups, acessos ao banco, se o checkbox já linka `/privacidade`.

## Checklist
| # | Item | Situação | Quem |
|---|---|---|---|
| 1 | Controlador: "Codenes, nome fantasia de Wesley Nunes"; trocar ao abrir CNPJ/MEI | Texto pronto; trocar depois | Dono |
| 2 | E-mail contato@codenes.com.br | Dono criar a caixa antes de divulgar | Dono |
| 3 | Publicar CPF | Decidido: não publicar | Dono |
| 4 | Link da política no checkbox e no rodapé | Reverificar | Zeca |
| 5 | Aceite gravado com data e versão | Feito no schema; subir `consent_version` a cada mudança do texto | Zeca |
| 6 | Validar aceite no servidor | Reverificar com o Tuco | Zeca/Tuco |
| 7 | Base legal e artigo | A confirmar com advogado | Advogado |
| 8 | Retenção: 12 meses (sugestão) e rotina de exclusão | Sugestão; rotina não existe | Dono + Zeca |
| 9 | Resposta a titulares: 15 dias (sugestão) | Sugestão | Dono + advogado |
| 10 | Operadores e transferência internacional (Neon, Cloudflare, Meta) | A confirmar com advogado | Advogado |
| 11 | Região do Neon: AWS sa-east-1 (São Paulo) | Confirmado pelo dono no painel | Concluído |
| 12 | Banner de cookies: só preferências locais e fontes externas | A confirmar com advogado | Advogado |
| 13 | Fontes hospedadas localmente | Feito pelo Zeca; política já ajustada | Concluído |
| 20 | Ofertas: caixa de consentimento separada, opcional e gravada | A implementar | Zeca |
| 14 | Instalar analytics/pixel exige atualizar política e avaliar consentimento | Regra | Dono/Duda |
| 15 | WhatsApp: usar o contato só para o orçamento; sem listas ou difusão sem consentimento próprio | Regra interna | Dono |
| 16 | Aviso para não enviar dado sensível na mensagem | Política tem; reverificar no formulário | Zeca |
| 17 | Registro simples das operações de tratamento | Pendente | Dono |
| 18 | Plano de incidente e acesso ao Neon (quem tem senha, rotação) | Não verificado | Dono/Zeca |
| 19 | Remover `noindex` de `/privacidade` só após revisão do advogado | Regra | Zeca |

## Perguntas para o advogado
1. Qual base legal usar para orçamento por formulário, assistente e WhatsApp?
2. Pessoa física autônoma: precisa publicar CPF? Quem é o contato do titular?
3. Prazo de retenção razoável para leads que não fecharam?
4. Texto exigido para transferência internacional (Neon, Cloudflare, Meta)?
5. Banner de cookies é exigido só com localStorage de preferência?
6. Posso reutilizar o contato para ofertas futuras? Em que condições?
7. O aviso do checkbox e o prazo de resposta de 15 dias estão adequados?
