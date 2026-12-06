import cardapio from "@/assets/services/cardapio-digital.jpg";
import catalogo from "@/assets/services/catalogo-produtos.jpg";
import landing from "@/assets/services/landing-pages.jpg";
import oficina from "@/assets/services/oficina.jpg";
import institucional from "@/assets/services/sites-institucionais.jpg";

/** Foto 16:10 por id de serviço. */
export const SERVICE_IMAGES: Record<string, string | undefined> = {
  "landing-pages": landing,
  "sites-institucionais": institucional,
  "cardapio-digital": cardapio,
  "catalogo-produtos": catalogo,
  oficina,
};
