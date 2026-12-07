"use client";

import { useSyncExternalStore } from "react";

// ── Estado "a página já rolou?" — usado pelos headers para ganhar fundo ──
// useSyncExternalStore evita setState em efeito e é seguro na hidratação
// (no servidor a página está sempre no topo).

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const serverSnapshot = () => false;

export function useScrolled(threshold = 24): boolean {
  return useSyncExternalStore(subscribe, () => window.scrollY > threshold, serverSnapshot);
}
