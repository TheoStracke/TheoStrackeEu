"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { WhatsappIcon } from "./icons";

interface WhatsAppFloatProps {
  /** link wa.me montado no servidor (mensagem padrão no idioma) */
  href: string;
  label: string;
}

/**
 * Botão flutuante de WhatsApp em todas as páginas (layout raiz).
 * Some enquanto algum elemento marcado com data-wa-float-hide estiver na tela
 * (ex.: o formulário de /sites), para não cobrir botões de envio.
 * Sem JS ele aparece normalmente: é só um link.
 */
export function WhatsAppFloat({ href, label }: WhatsAppFloatProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-wa-float-hide]");
    if (targets.length === 0) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      title={label}
      inert={hidden}
      data-cursor="visit"
      data-track="whatsapp_click"
      data-track-context="float"
      data-wa=""
      className={clsx(
        "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[150] flex size-14 items-center justify-center rounded-full bg-white text-background shadow-[0_18px_50px_-12px_rgb(0_0_0/0.85)] ring-1 ring-black/10 transition-[opacity,transform] duration-300 hover:scale-105 focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:scale-100 md:bottom-8 md:right-8",
        hidden ? "pointer-events-none translate-y-3 opacity-0" : "translate-y-0 opacity-100",
      )}
    >
      <WhatsappIcon className="size-7" />
    </a>
  );
}
