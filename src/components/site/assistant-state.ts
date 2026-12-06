import { useSyncExternalStore } from "react";

let open = false;
const listeners = new Set<() => void>();

/** Estado aberto/fechado do assistente, compartilhado entre botão flutuante, balão e seta de topo. */
export function setAssistantOpen(value: boolean): void {
  if (open === value) return;
  open = value;
  listeners.forEach((l) => l());
}

export function useAssistantOpen(): boolean {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => open,
    () => false,
  );
}
