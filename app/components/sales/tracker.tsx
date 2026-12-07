"use client";

import { useEffect } from "react";
import { captureAttribution, describeAttribution, track, type EventParams, type SalesEvent } from "@/lib/sales/analytics";

/** data-track-package → "package"; data-track-case → "case"... */
function paramsOf(element: HTMLElement): EventParams {
  const params: EventParams = {};
  for (const [key, value] of Object.entries(element.dataset)) {
    if (!key.startsWith("track") || key === "track" || value === undefined) continue;
    const name = key.slice(5).replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`).replace(/^_/, "");
    params[name] = value;
  }
  return params;
}

/**
 * Rastreamento por delegação: os CTAs continuam sendo links renderizados no
 * servidor, com data-track="evento" e data-track-*="parâmetros".
 * Também guarda as UTMs da primeira visita e as anexa às mensagens de WhatsApp.
 */
export function SalesTracker() {
  useEffect(() => {
    captureAttribution();

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!target) return;
      track(target.dataset.track as SalesEvent, paramsOf(target));

      // UTMs na mensagem de WhatsApp (o href é lido depois deste handler)
      if (target instanceof HTMLAnchorElement && "wa" in target.dataset && !("waTagged" in target.dataset)) {
        const source = describeAttribution();
        if (!source) return;
        const url = new URL(target.href);
        const text = `${url.searchParams.get("text") ?? ""}\n\n(${source})`;
        // encodeURIComponent (e não URLSearchParams): espaço vira %20, não "+"
        target.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(text)}`;
        target.dataset.waTagged = "";
      }
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
