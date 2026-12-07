"use client";

import clsx from "clsx";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { useScrolled } from "@/lib/use-scrolled";
import { TsLogo, WhatsappIcon } from "../ui/icons";
import { LanguageSwitcher } from "../ui/language-switcher";

interface SalesHeaderProps {
  lang: Locale;
  labels: { skip: string; home: string; whatsapp: string; quote: string; language: string };
  /** null = WhatsApp não configurado → o botão vira "Orçamento grátis" */
  whatsappHref: string | null;
  /** âncora do formulário (na própria página) ou rota /sites#orcamento (privacidade) */
  quoteHref: string;
  /** faixa acima do header (lote promocional); rola junto com a página */
  banner?: ReactNode;
}

/**
 * Header mínimo da página de vendas: logo, idioma e um único botão.
 * Menos saídas = mais conversão. Ganha fundo com blur ao rolar (sem canvas
 * atrás, o backdrop-filter aqui é barato).
 *
 * sticky (e não fixed): ocupa espaço no fluxo, então a faixa do lote pode
 * ficar acima dele e o conteúdo nunca nasce escondido atrás do header.
 */
export function SalesHeader({ lang, labels, whatsappHref, quoteHref, banner }: SalesHeaderProps) {
  const scrolled = useScrolled(8);

  return (
    <>
      <a
        href="#main"
        className="label fixed left-4 top-4 z-[300] -translate-y-24 rounded-full bg-white px-4 py-3 text-background transition-transform focus-visible:translate-y-0"
      >
        {labels.skip}
      </a>
      {banner}
      <header
        className={clsx(
          "sticky top-0 z-[160] border-b transition-[background-color,border-color] duration-300",
          scrolled ? "border-line bg-background/80 backdrop-blur-md" : "border-transparent",
        )}
      >
        <div className="container-editorial flex h-16 items-center justify-between gap-3 md:h-20">
          <Link
            href={`/${lang}` as Route}
            prefetch={false}
            aria-label={labels.home}
            className="flex min-h-12 min-w-12 items-center text-white"
          >
            <TsLogo className="h-6 w-auto md:h-7" />
          </Link>
          <div className="flex items-center gap-1 sm:gap-4">
            <LanguageSwitcher
              current={lang}
              label={labels.language}
              linkClassName="flex min-h-12 min-w-11 items-center justify-center"
            />
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener"
                data-track="whatsapp_click"
                data-track-context="header"
                data-wa=""
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/35 px-4 font-display text-sm font-medium text-white transition-colors hover:border-white md:text-base"
              >
                <WhatsappIcon className="size-5" />
                <span className="hidden sm:inline">{labels.whatsapp}</span>
                <span className="sr-only sm:hidden">{labels.whatsapp}</span>
              </a>
            ) : (
              <a
                href={quoteHref}
                data-track="cta_click"
                data-track-location="header"
                className="hidden min-h-12 items-center rounded-full border border-white/35 px-5 font-display text-base font-medium text-white transition-colors hover:border-white sm:inline-flex"
              >
                {labels.quote}
              </a>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
