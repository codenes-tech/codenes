type EventFn = (command: "event", name: string, params: Record<string, string>) => void;

/** Registra clique no WhatsApp se houver gtag (GA4) ou plausible na página; sem eles não faz nada. */
export function trackWhatsappClick(location: string): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: EventFn;
    plausible?: (name: string, opts: { props: Record<string, string> }) => void;
  };
  w.gtag?.("event", "whatsapp_click", { location });
  w.plausible?.("whatsapp_click", { props: { location } });
}
