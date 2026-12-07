import { ArrowDown, Clock, Globe, MapPin } from "lucide-react";
import { cases, packages, salesConfig, type SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { fill } from "@/lib/sales/format";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";
import { DeviceMockup } from "./device-mockup";
import { ButtonLink, QUOTE_HREF, WhatsAppButton } from "./ui";

interface HeroProps {
  lang: Locale;
  copy: SalesCopy;
}

/**
 * Primeira tela: h1 com a palavra-chave, promessa, CTAs e linha de confiança
 * cabem sem rolar em 390×844. O mockup vem abaixo no mobile e ao lado no desktop.
 * Sem animação de entrada: o LCP (título) pinta no primeiro frame.
 */
export function SalesHero({ lang, copy }: HeroProps) {
  const t = copy.hero;
  const landingDays = packages.find((p) => p.id === "landing")?.deliveryDays ?? null;
  const subtitle = landingDays ? t.subtitle + fill(t.deadline, { days: landingDays }) : t.subtitle;
  const showcase = cases.find((c) => c.kind === "site");

  const trust = [
    salesConfig.responseHours && { Icon: Clock, text: fill(t.response, { hours: salesConfig.responseHours }) },
    { Icon: Globe, text: t.nationwide },
    { Icon: MapPin, text: t.location },
  ].filter((item) => !!item);

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="container-editorial grid items-center gap-12 pb-16 pt-24 md:pt-32 lg:min-h-svh lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24"
    >
      <div className="flex flex-col gap-6 md:gap-8">
        <p className="label text-white/65">{t.eyebrow}</p>
        <h1
          id="inicio-title"
          className="display text-[clamp(2.15rem,6.2vw+0.6rem,5.25rem)] leading-[0.95] text-balance text-white lg:text-[clamp(2.75rem,5vw+0.25rem,5.25rem)]"
        >
          {t.title}
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-xl md:leading-relaxed">{subtitle}</p>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink
            href={QUOTE_HREF}
            data-track="cta_click"
            data-track-location="hero"
            icon={<ArrowDown className="size-4" aria-hidden="true" />}
          >
            {t.ctaPrimary}
          </ButtonLink>
          <WhatsAppButton href={buildWhatsAppLink({ context: "hero", lang })} context="hero">
            {t.ctaWhatsapp}
          </WhatsAppButton>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
          {trust.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon className="size-4 text-white/50" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      {showcase && (
        <DeviceMockup
          eager
          sizes="(min-width: 1024px) 45vw, 92vw"
          desktop={{ src: showcase.desktop, alt: copy.cases.items[showcase.id].alt }}
          mobile={
            showcase.mobile
              ? { src: showcase.mobile, alt: fill(t.mockupMobileAlt, { name: copy.cases.items[showcase.id].name }) }
              : null
          }
          className="mx-auto w-full max-w-[40rem]"
        />
      )}
    </section>
  );
}
