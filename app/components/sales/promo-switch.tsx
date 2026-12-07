"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { isPromoActive, promoRemainingMs } from "@/lib/sales/promo";

// setTimeout aceita no máximo ~24,8 dias; acima disso o timer nem é armado
const MAX_TIMEOUT = 2_147_483_647;

/** Avisa quando o lote acaba com a página aberta (e ao voltar de uma aba em segundo plano). */
function subscribe(onChange: () => void) {
  const remaining = promoRemainingMs();
  const timer = remaining > 0 && remaining < MAX_TIMEOUT ? window.setTimeout(onChange, remaining + 1000) : undefined;
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

const getSnapshot = () => isPromoActive();

interface PromoSwitchProps {
  /** o que o servidor decidiu ao gerar o HTML (evita divergência na hidratação) */
  initial: boolean;
  /** conteúdo durante o lote */
  promo: ReactNode;
  /** conteúdo depois do lote (nada, se omitido) */
  regular?: ReactNode;
}

/**
 * Alterna entre o conteúdo do lote e o normal conforme PROMO_ENDS_AT.
 * O HTML estático sai com a decisão do servidor; no navegador o relógio do
 * visitante corrige na hora se o lote já tiver acabado.
 */
export function PromoSwitch({ initial, promo, regular = null }: PromoSwitchProps) {
  const active = useSyncExternalStore(subscribe, getSnapshot, () => initial);
  return <>{active ? promo : regular}</>;
}
