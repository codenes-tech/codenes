---
name: escrever-spec
description: Use quando o usuário descrever uma funcionalidade ou pedir para detalhar uma spec. Gera arquivo em docs/specs com critérios verificáveis.
---

# Escrever spec

1. Ler `docs/principios.md`, `docs/estado-atual.md` e as specs vizinhas em `docs/specs`.
2. Criar `docs/specs/SPEC-NN-nome.md` (próximo número livre) com status, objetivo, regras, critérios de aceite e testes.
3. Textos públicos ficam em `src/content/pt.ts`; regras puras em `src/domain/`.
4. Não inventar regra que não esteja no pedido ou nas regras já documentadas.
5. Dúvida: perguntar. Não escrever código de produção nesta skill.
