# SPEC-00 Site atual

Status: concluída.

Registra o site como veio da Lovable; o design não muda.

## Regras

- Rotas: `/`, `/servicos`, `/servicos/$id` (landing-pages, catalogo-digital, cardapio-digital, oficina, barbearia), `/sobre`, `/faq`, `/contato`.
- Textos em `src/content/pt.ts`; marca "Codenes" validada por `assertPublicBrand`.
- Tema claro por padrão; `.dark` persistido em localStorage por script inline.
- WhatsApp flutuante e links de contato em `src/domain/brand.ts` e `src/domain/whatsapp.ts`.

## Aceite

Páginas renderizam sem erro (`src/test/app-routing.test.tsx`) e `make ci` passa.
