import { pt } from "./pt";

/** Sem itens publicados a seção "Clientes" não existe (e o link do menu também some). */
export function hasProof(): boolean {
  return pt.proof.published && pt.proof.items.length > 0;
}
