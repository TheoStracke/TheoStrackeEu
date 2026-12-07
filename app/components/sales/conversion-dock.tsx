"use client";

import clsx from "clsx";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsappIcon } from "../ui/icons";
import { QUOTE_HREF, QUOTE_ID } from "./ui";

interface ConversionDockProps {
  labels: { whatsapp: string; quote: string };
  whatsappHref: string | null;
}

/**
 * Celular: barra fixa na zona do polegar (WhatsApp + Orçamento).
 * Desktop: botão flutuante discreto de WhatsApp.
 * Aparece depois que o hero sai da tela e some enquanto o formulário está
 * visível (não cobre o botão de envio).
 */
export function ConversionDock({ labels, whatsappHref }: ConversionDockProps) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [formVisible, setFormVisible] = useState(false);
  const visible = !heroVisible && !formVisible;

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const form = document.getElementById(QUOTE_ID);
    if (!hero || !form) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting);
        if (entry.target === form) setFormVisible(entry.isIntersecting);
      }
    });
    observer.observe(hero);
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* celular */}
      <div
        inert={!visible}
        className={clsx(
          "fixed inset-x-0 bottom-0 z-[150] border-t border-line bg-background/90 px-4 pt-3 backdrop-blur-md transition-transform duration-500 ease-expo md:hidden",
          "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
          visible ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="flex gap-3">
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener"
              data-track="whatsapp_click"
              data-track-context="dock"
              data-wa=""
              className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full border border-white/35 font-display text-base font-medium text-white"
            >
              <WhatsappIcon className="size-5" />
              {labels.whatsapp}
            </a>
          )}
          <a
            href={QUOTE_HREF}
            data-track="cta_click"
            data-track-location="dock"
            className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-accent font-display text-base font-medium text-background"
          >
            {labels.quote}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* desktop */}
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener"
          inert={!visible}
          data-track="whatsapp_click"
          data-track-context="float"
          data-wa=""
          className={clsx(
            "fixed bottom-6 right-6 z-[150] hidden min-h-14 items-center gap-2 rounded-full border border-white/25 bg-background/90 px-5 font-display text-base font-medium text-white shadow-[0_20px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-md transition-[opacity,transform,border-color] duration-500 ease-expo hover:border-white md:flex",
            visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
          )}
        >
          <WhatsappIcon className="size-5" />
          {labels.whatsapp}
        </a>
      )}
    </>
  );
}
