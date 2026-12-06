# Princípios

O desenvolvimento segue SDD: a spec vem antes do código de produção, e cada regra tem teste.

## Ciclo

1. Especificar em `docs/specs`.
2. Escrever o teste que falha.
3. Implementar o mínimo para passar.
4. Refatorar com os testes protegendo.
5. Atualizar a spec e só então marcá-la como concluída.

## Código

- TypeScript estrito, sem `any`.
- Nomes técnicos em inglês. Textos da interface em português do Brasil, em `src/content/pt.ts`.
- Marca sempre "Codenes" (nunca "Codeness"); a guarda está em `src/domain/brand.ts`.
- Regras puras em `src/domain/`, sem React e sem DOM em nível de módulo.
- Acesso a banco só em arquivos `*.server.ts`, importados dentro de server functions.
- Componentes de UI (shadcn) em `src/components/ui`; componentes do site em `src/components/site`; páginas em `src/routes`.

## Dados do cliente

Leads (nome, telefone, segmento, Instagram, mensagem) são dados pessoais: só `INSERT` pela página, nenhuma leitura pública, nada em log. `DATABASE_URL` fica em secret, nunca no repositório.

## Pronto quando

A spec existe, os testes unitários passam e `make ci` passa.

## Interface

Celular primeiro. Não alterar a paleta nem o layout sem pedido.
