"use client";

import clsx from "clsx";
import type { Route } from "next";
import Link from "next/link";
import { useCallback, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useScrolled } from "@/lib/use-scrolled";
import type { Dictionary } from "@/types/dictionary";
import { Magnetic } from "../motion/magnetic";
import { useScrollTo } from "../providers/smooth-scroll";
import { TsLogo } from "./icons";
import { LanguageSwitcher } from "./language-switcher";
import { Menu } from "./menu";

const MENU_ID = "site-menu";

interface HeaderProps {
  lang: Locale;
  dict: Pick<Dictionary, "nav" | "languageSwitcher"> & {
    location: string;
    briefing: Pick<Dictionary["briefing"], "navCta" | "menuLabel">;
  };
  /** home tem capítulos na página; nas internas os links voltam para a home */
  page: "home" | "projects" | "case" | "briefing";
}

/**
 * Header fixo. No topo usa mix-blend-difference (legível sobre qualquer fundo);
 * depois de rolar ganha uma barra sólida para o conteúdo não passar por baixo
 * do texto. Sólida e não com blur: o backdrop-filter sobre o canvas de
 * partículas seria recalculado a cada frame.
 */
export function Header({ lang, dict, page }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  // com o menu aberto a cortina já cobre tudo: a barra some
  const solid = scrolled && !open;
  const scrollTo = useScrollTo();
  const close = useCallback(() => setOpen(false), []);
  const home = `/${lang}` as Route;
  const isHome = page === "home";
  const briefingHref = `/${lang}/briefing` as Route;

  return (
    <>
      <a
        href="#main"
        className="label fixed left-4 top-4 z-[300] -translate-y-20 rounded-full bg-accent px-4 py-3 text-background transition-transform focus-visible:translate-y-0"
      >
        {dict.nav.skipToContent}
      </a>

      <header
        className={clsx(
          "pointer-events-none fixed inset-x-0 top-0 z-[160] border-b text-white transition-[background-color,border-color] duration-500",
          solid ? "pointer-events-auto border-line bg-background/95" : "border-transparent mix-blend-difference",
        )}
      >
        <div
          className={clsx(
            "container-editorial flex items-center justify-between transition-[padding] duration-500 ease-expo",
            solid ? "py-3.5 md:py-4" : "py-5 md:py-7",
          )}
        >
          <Magnetic strength={0.25}>
            {isHome ? (
              <button
                type="button"
                aria-label={dict.nav.home}
                className="pointer-events-auto block"
                onClick={() => scrollTo(0, { duration: 2.4 })}
              >
                <TsLogo className="h-6 w-auto md:h-7" dotColor="currentColor" />
              </button>
            ) : (
              <Link
                href={home}
                aria-label={dict.nav.home}
                transitionTypes={["nav-back"]}
                className="pointer-events-auto block"
              >
                <TsLogo className="h-6 w-auto md:h-7" dotColor="currentColor" />
              </Link>
            )}
          </Magnetic>

          <span className="label hidden text-white/60 lg:block">{dict.location}</span>

          <div className="pointer-events-auto flex items-center gap-3 md:gap-6">
            <LanguageSwitcher current={lang} label={dict.languageSwitcher.label} className="hidden sm:flex" />
            {page !== "briefing" && (
              <Link
                href={briefingHref}
                transitionTypes={["nav-forward"]}
                className="label hidden rounded-full bg-white px-4 py-2.5 text-black transition-opacity duration-500 hover:opacity-80 md:block"
              >
                {dict.briefing.navCta}
              </Link>
            )}
            <Magnetic strength={0.3}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={MENU_ID}
                onClick={() => setOpen((value) => !value)}
                className="label group flex items-center gap-3 rounded-full border border-white/30 px-4 py-2.5 transition-colors duration-500 hover:border-white"
              >
                <span className="relative block h-2 w-4" aria-hidden="true">
                  <span
                    className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-expo ${open ? "translate-y-1 rotate-45" : ""}`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ease-expo ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
                  />
                </span>
                {open ? dict.nav.close : dict.nav.menu}
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <Menu
        id={MENU_ID}
        open={open}
        onClose={close}
        dict={dict.nav}
        homeHref={isHome ? null : home}
        briefing={page === "briefing" ? null : { href: briefingHref, label: dict.briefing.menuLabel }}
      />
      {/* idiomas também ficam acessíveis no mobile, dentro do menu aberto */}
      {open && (
        <div className="fixed inset-x-0 bottom-6 z-[160] flex justify-center sm:hidden">
          <LanguageSwitcher current={lang} label={dict.languageSwitcher.label} />
        </div>
      )}
    </>
  );
}
