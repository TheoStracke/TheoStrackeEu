import { Mail, MapPin } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { salesConfig, type SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";
import { InstagramIcon, LinkedinIcon, TsLogo, WhatsappIcon } from "../ui/icons";
import { CookiePreferencesButton } from "./consent";

interface SalesFooterProps {
  lang: Locale;
  copy: SalesCopy;
  /** só há preferências de cookies se algum rastreador estiver configurado */
  hasTrackers: boolean;
}

const linkClass = "inline-flex min-h-12 items-center gap-2 text-white/75 transition-colors hover:text-white";

export function SalesFooter({ lang, copy, hasTrackers }: SalesFooterProps) {
  const t = copy.footer;
  const whatsapp = buildWhatsAppLink({ context: "closing", lang });

  return (
    <footer className="border-t border-line pb-28 md:pb-0">
      <div className="container-editorial grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:py-20">
        <div className="flex flex-col gap-4">
          <TsLogo className="h-7 w-auto self-start text-white" />
          <p className="font-display text-xl font-medium tracking-tight text-white">Theo Stracke</p>
          <p className="max-w-xs text-base leading-relaxed text-white/75">{t.tagline}</p>
          <p className="flex items-center gap-2 text-base text-white/75">
            <MapPin className="size-4" aria-hidden="true" />
            {copy.hero.location}
          </p>
        </div>

        <ul className="flex flex-col text-base">
          <li>
            <a href={`mailto:${salesConfig.email}`} className={linkClass}>
              <Mail className="size-4" aria-hidden="true" />
              {salesConfig.email}
            </a>
          </li>
          {whatsapp && (
            <li>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener"
                data-track="whatsapp_click"
                data-track-context="footer"
                data-wa=""
                className={linkClass}
              >
                <WhatsappIcon className="size-4" />
                WhatsApp
              </a>
            </li>
          )}
          <li>
            <a href={salesConfig.instagram.url} target="_blank" rel="noopener" className={linkClass}>
              <InstagramIcon className="size-4" />
              {salesConfig.instagram.handle}
            </a>
          </li>
          <li>
            <a href={salesConfig.linkedin} target="_blank" rel="noopener" className={linkClass}>
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
          </li>
        </ul>

        <ul className="flex flex-col text-base">
          <li>
            <Link href={`/${lang}` as Route} prefetch={false} className={linkClass}>
              {t.portfolio}
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/privacidade` as Route} className={linkClass}>
              {t.privacy}
            </Link>
          </li>
          {hasTrackers && (
            <li>
              <CookiePreferencesButton label={t.cookies} />
            </li>
          )}
        </ul>
      </div>
      <div className="container-editorial border-t border-line py-6 text-sm text-white/65">
        © {new Date().getFullYear()} Theo Stracke — {t.rights}
      </div>
    </footer>
  );
}
