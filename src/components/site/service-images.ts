import cardapio from "@/assets/services/cardapio-digital.jpg";
import catalogo from "@/assets/services/catalogo-produtos.jpg";
import landing from "@/assets/services/landing-pages.jpg";
import oficina from "@/assets/services/oficina.jpg";

/** Foto 16:10 por id de serviço. `sites-institucionais` ainda não tem imagem (ver relatório). */
export const SERVICE_IMAGES: Record<string, string | undefined> = {
  "landing-pages": landing,
  "cardapio-digital": cardapio,
  "catalogo-produtos": catalogo,
  oficina,
};
