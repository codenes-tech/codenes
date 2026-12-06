import { useEffect, useState } from "react";

const KEY = "codenes-wa-balloon";
const DAYS = 60;
export const BALLOON_DELAY_MS = 6000;

function dismissedRecently(): boolean {
  try {
    const t = Number(localStorage.getItem(KEY));
    return t > 0 && Date.now() - t < DAYS * 86_400_000;
  } catch {
    return false;
  }
}

/** Balão de convite: aparece após 6 s, some ao fechar (60 dias) e fica oculto com o formulário à vista. */
export function useBalloon(enabled: boolean) {
  const [ready, setReady] = useState(false);
  const [closed, setClosed] = useState(true);
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    setClosed(dismissedRecently());
    const id = window.setTimeout(() => setReady(true), BALLOON_DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const form = document.getElementById("contato");
    if (!form) return;
    const obs = new IntersectionObserver(([e]) => setFormInView(!!e?.isIntersecting), {
      threshold: 0.1,
    });
    obs.observe(form);
    return () => obs.disconnect();
  }, []);

  const close = () => {
    setClosed(true);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* sem armazenamento: só fecha nesta visita */
    }
  };
  return { show: enabled && ready && !closed && !formInView, closed, close };
}
